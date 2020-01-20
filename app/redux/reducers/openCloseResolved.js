import {OPEN_CLOSE_REQUEST, OPEN_CLOSE_LOADING, OPEN_CLOSE_LOADED} from '../actions/openCloseResolved';


export const getOpenCloseReducers =(state=[], action)=>{
    switch(action.type){
        case OPEN_CLOSE_REQUEST:
            return{
                ...state,
                payloadOpenClose:action.payloadOpenClose,
                isLoading:true
    
        }
        case OPEN_CLOSE_LOADING:
            return{
                ...state,
                payloadOpenClose:{},
                isLoading:action.isLoading

            }
        case OPEN_CLOSE_LOADED:
            return{
                ...state,
                isLoading:action.isLoading
            }
        default:
        return state
    }

}
