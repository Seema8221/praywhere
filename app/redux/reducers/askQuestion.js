import {ASK_QUESTION_REQUEST, ASK_QUESTION_LOADING, ASK_QUESTION_LOADED} from '../actions/askQuestion';

export const askQuestionReducer = (state=[], action) =>{
    switch(action.type){
        case ASK_QUESTION_REQUEST:
            return{
            ...state,
            payload:action.payload,
            isloadingComplete:true

        }
        case ASK_QUESTION_LOADING:
            return{
                ...state,
                payload:{},
                isloadingComplete: action.isloadingComplete
        }
        case ASK_QUESTION_LOADED:
            return{
                ...state,
                isloadingComplete: action.isloadingComplete
            }
        default:
        return state
        
    }

}