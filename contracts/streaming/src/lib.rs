#![no_std]

use soroban_sdk::{contracttype, contractimpl, Address, Env, Symbol, Vec, Map, BigInt};

#[contracttype]
pub struct Stream {
    pub sender: Address,
    pub recipient: Address,
    pub amount_per_second: BigInt,
    pub start_time: u64,
    pub end_time: u64,
    pub withdrawn_amount: BigInt,
}

#[contracttype]
pub enum StreamStatus {
    Active,
    Completed,
    Cancelled,
}

pub struct StreamingContract;

#[contractimpl]
impl StreamingContract {
    pub fn create_stream(
        env: Env,
        recipient: Address,
        amount_per_second: BigInt,
        duration_seconds: u64,
    ) -> u64 {
        let sender = env.current_contract_address();
        let current_time = env.ledger().timestamp();
        let stream_id = env.storage().instance().get::<Symbol, u64>(&Symbol::new(&env, "stream_counter")).unwrap_or(0) + 1;
        
        let stream = Stream {
            sender: sender.clone(),
            recipient,
            amount_per_second,
            start_time: current_time,
            end_time: current_time + duration_seconds,
            withdrawn_amount: BigInt::zero(&env),
        };
        
        env.storage().instance().set(&Symbol::new(&env, "stream_counter"), &stream_id);
        env.storage().instance().set(&Symbol::new(&env, &format!("stream_{}", stream_id)), &stream);
        env.storage().instance().set(&Symbol::new(&env, &format!("status_{}", stream_id)), &StreamStatus::Active);
        
        stream_id
    }
    
    pub fn withdraw_from_stream(env: Env, stream_id: u64, amount: BigInt) -> bool {
        let stream_key = Symbol::new(&env, &format!("stream_{}", stream_id));
        let status_key = Symbol::new(&env, &format!("status_{}", stream_id));
        
        let stream: Stream = env.storage().instance().get(&stream_key).unwrap();
        let status: StreamStatus = env.storage().instance().get(&status_key).unwrap();
        
        if status != StreamStatus::Active {
            return false;
        }
        
        let current_time = env.ledger().timestamp();
        let elapsed_time = if current_time >= stream.end_time {
            stream.end_time - stream.start_time
        } else {
            current_time - stream.start_time
        };
        
        let total_available = stream.amount_per_second * BigInt::from_u32(&env, elapsed_time as u32);
        let withdrawable = total_available - stream.withdrawn_amount;
        
        if amount > withdrawable {
            return false;
        }
        
        // In a real implementation, you would transfer tokens here
        // For now, we'll just update the withdrawn amount
        let mut updated_stream = stream;
        updated_stream.withdrawn_amount += amount;
        
        env.storage().instance().set(&stream_key, &updated_stream);
        
        // Check if stream is completed
        if current_time >= stream.end_time && updated_stream.withdrawn_amount >= total_available {
            env.storage().instance().set(&status_key, &StreamStatus::Completed);
        }
        
        true
    }
    
    pub fn get_stream_balance(env: Env, stream_id: u64) -> BigInt {
        let stream_key = Symbol::new(&env, &format!("stream_{}", stream_id));
        let status_key = Symbol::new(&env, &format!("status_{}", stream_id));
        
        let stream: Stream = env.storage().instance().get(&stream_key).unwrap();
        let status: StreamStatus = env.storage().instance().get(&status_key).unwrap();
        
        if status != StreamStatus::Active {
            return BigInt::zero(&env);
        }
        
        let current_time = env.ledger().timestamp();
        let elapsed_time = if current_time >= stream.end_time {
            stream.end_time - stream.start_time
        } else {
            current_time - stream.start_time
        };
        
        let total_available = stream.amount_per_second * BigInt::from_u32(&env, elapsed_time as u32);
        total_available - stream.withdrawn_amount
    }
}
