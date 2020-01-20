import {REGISTERATION_MY_REQUEST, REGISTERATION_LOADING, REGISTERATION_LOADED} from '../actions/register';

export const registerReducer = (state=[], action) =>{
    switch(action.type){
        case REGISTERATION_MY_REQUEST:
            return{
            ...state,
            payload:action.payload,
            isloadingComplete:true

        }
        case REGISTERATION_LOADING:
            return{
                ...state,
                payload:{},
                isloadingComplete: action.isloadingComplete
        }
        case REGISTERATION_LOADED:
            return{
                ...state,
                isloadingComplete: action.isloadingComplete
            }
        default:
        return state
        
    }

}