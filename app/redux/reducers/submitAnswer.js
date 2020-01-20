import {SUBMITANSWER_MY_REQUEST, SUBMITANSWER_LOADING, SUBMITANSWER_LOADED} from '../actions/submitAnswer';

export const submitAnswerReducer = (state=[], action) =>{
    switch(action.type){
        case SUBMITANSWER_MY_REQUEST:
            return{
            ...state,
            payload:action.payload,
            isloadingComplete:true

        }
        case SUBMITANSWER_LOADING:
            return{
                ...state,
                payload:{},
                isloadingComplete: action.isloadingComplete
        }
        case SUBMITANSWER_LOADED:
            return{
                ...state,
                isloadingComplete: action.isloadingComplete
            }
        default:
        return state
        
    }

}