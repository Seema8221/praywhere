import {VOTING_REQUEST, VOTING_LOADING, VOTING_LOADED} from '../actions/askQuestion';

export const votingReducer = (state=[], action) =>{
    switch(action.type){
        case VOTING_REQUEST:
            return{
            ...state,
            payloadVoting:action.payloadVoting,
            isloadingVoting:true

        }
        case VOTING_LOADING:
            return{
                ...state,
                payloadVoting:{},
                isloadingVoting: action.isloadingVoting
        }
        case VOTING_LOADED:
            return{
                ...state,
                isloadingVoting: action.isloadingVoting
            }
        default:
        return state
        
    }

}