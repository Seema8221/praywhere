import {COMMUNITY_QUESTION_REQUEST, COMMUNITY_QUESTION_LOADING, COMMUNITY_QUESTION_LOADED } from '../actions/communityQues';

export const communityReducer = (state=[], action) =>{
    switch(action.type){
        case COMMUNITY_QUESTION_REQUEST:
            return{
            ...state,
            payloadCommunity:action.payloadCommunity,
            isloadingCommunity:true

        }
        case COMMUNITY_QUESTION_LOADING:
            return{
                ...state,
                payloadCommunity:{},
                isloadingCommunity: action.isloadingCommunity
        }
        case COMMUNITY_QUESTION_LOADED:
            return{
                ...state,
                isloadingCommunity: action.isloadingCommunity
            }
        // case HOMESCREEN_FAILED_LOAD:
        //     return {
        //        ...state,
        //        payload:[]
        //     }
        default:
        return state
        
    }

}