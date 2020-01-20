import {FEED_BACK_REQUEST, FEED_BACK_LOADING, FEED_BACK_LOADED} from '../actions/feedBack';

export const feedBackReducer = (state=[], action) =>{
    switch(action.type){
        case FEED_BACK_REQUEST:
            return{
            ...state,
            payload:action.payload,
            isloadingComplete:true

        }
        case FEED_BACK_LOADING:
            return{
                ...state,
                payload:{},
                isloadingComplete: action.isloadingComplete
        }
        case FEED_BACK_LOADED:
            return{
                ...state,
                isloadingComplete: action.isloadingComplete
            }
        default:
        return state
        
    }

}