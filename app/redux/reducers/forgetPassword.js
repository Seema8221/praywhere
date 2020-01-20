import {FORGET_REQUEST, FORGET_LOADING, FORGET_LOADED} from '../actions/forgetPassword';

export const forgetReducer = (state = [], action) =>{
   switch(action.type){
        case FORGET_REQUEST:
        return{
            ...state,
            payload:action.payload,
            isLoadingComplete:true,

        }
        case FORGET_LOADING:
            return{
                ...state,
                payload:{},
                isLoadingComplete:action.isLoadingComplete,
            }
        case FORGET_LOADED:
            return{
                ...state,
                isLoadingComplete:action.isLoadingComplete
        }
        default:
        return state
   }

}

