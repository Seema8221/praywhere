import {GET_COUNTRY_STATE_CITY_REQUEST, GET_COUNTRY_STATE_CITY_LOADING, GET_COUNTRY_STATE_CITY_LOADED} from '../actions/getCountry';


export const getCountryReducer = (state=[], action) =>{
    switch(action.type){
        case GET_COUNTRY_STATE_CITY_REQUEST:
            return{
            ...state,
            payloadCountry:action.payloadCountry,
            isloadingStateCity:true

        }
        case GET_COUNTRY_STATE_CITY_LOADING:
            return{
                ...state,
                payloadCountry:{},
                isloadingStateCity: action.isloadingStateCity
        }
        case GET_COUNTRY_STATE_CITY_LOADED:
            return{
                ...state,
                isloadingStateCity: action.isloadingStateCity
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