import {SUBMIT_PRAYER_REQUEST, SUBMIT_PRAYER_LOADING, SUBMIT_PRAYER_LOADED, SUBMIT_PRAYER_FAIL} from '../actions/SubmitPrayerForm';


export const submitPrayerReducer = (state=[], action) =>{
    switch(action.type){
            case SUBMIT_PRAYER_REQUEST:
                return{
                    ...state,
                    payload:action.payload,
                    isloadingComplete:true

                }
            case SUBMIT_PRAYER_LOADING:
                    return{
                        ...state,
                        payload:{},
                        isloadingComplete: action.isloadingComplete
                    }
                    case SUBMIT_PRAYER_LOADED:
                            return{
                                ...state,
                                isloadingComplete: action.isloadingComplete
                            }
                     default:
                    return state
    }

}