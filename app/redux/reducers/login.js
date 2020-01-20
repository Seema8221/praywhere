import {LOGIN_MY_REQUEST, LOGIN_LOADING, LOGIN_LOADED} from '../actions/login';

export const loginReducer = (state=[], action) =>{
    switch(action.type){
        case LOGIN_MY_REQUEST:
            return{
                ...state,
                payload:action.payload,
                isLoadingComplete:true,
            }
        case LOGIN_LOADING:
            return{
                ...state,
                payload:{},
                isLoadingComplete:action.isLoadingComplete,
            }
        case LOGIN_LOADED:
            return{
                ...state,
                isLoadingComplete:action.isLoadingComplete,
                
            }
        default:
        return state

    }

}
