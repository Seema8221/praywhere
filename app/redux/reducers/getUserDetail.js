import {GET_USER_DETAIL_REQUEST, GET_USER_DETAIL_LOADING, GET_USER_DETAIL_LOADED} from '../actions/getUserDetail';


export const getUserDetailReducer = (state=[], action) =>{
    switch(action.type){
        case GET_USER_DETAIL_REQUEST:
            return{
            ...state,
            payloadUser:action.payloadUser,
            isloadingCompleteUser:true

        }
        case GET_USER_DETAIL_LOADING:
            return{
                ...state,
                payloadUser:{},
                isloadingCompleteUser: action.isloadingCompleteUser
        }
        case GET_USER_DETAIL_LOADED:
            return{
                ...state,
                isloadingCompleteUser: action.isloadingCompleteUser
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