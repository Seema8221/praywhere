// import axios from '../tokenConf';
import axios from 'axios';
export const GET_COUNTRY_STATE_CITY_REQUEST = 'GET_COUNTRY_STATE_CITY_REQUEST';
export const GET_COUNTRY_STATE_CITY_LOADING = 'GET_COUNTRY_STATE_CITY_LOADING';
export const GET_COUNTRY_STATE_CITY_LOADED = 'GET_COUNTRY_STATE_CITY_LOADED';
export const HOMESCREEN_FAILED_LOAD  = 'HOMESCREEN_FAILED_LOAD';



//Featured Places
export function featuredPlaces(){

    let  result ={status:false,'messageeeeeeeeeee':''};
    return function(dispatch) {
         axios.get('https://praywhere.up2mark.com/api/featured_places?featured_id=2').then((response)=>{

            // console.log('Getting featured Places', response);
         
            if(response.status === 200)
            {
                console.log('Status',response.data.status);
            }
            else{
                console.warn('Some Error Occured', response.data.status);
                result.status = false;
            }
            dispatch(setCountryStateCity(response)); 
            dispatch(dataStatus(GET_COUNTRY_STATE_CITY_LOADED, true)); 
            

        }).catch(function(error){
            if(error.response){
                // console.log('error.response.data', error.response.data);
                alert(error.response.data.message);
                // console.log('error.response.status', error.response.status);

            }});
            return result;
     }

}


/*********** Setting Props ************/
function setCountryStateCity(data)
{
 
    return {
        type: GET_COUNTRY_STATE_CITY_REQUEST,
        payloadFeatured: data
      };

}

/******** Loading Status *********/
export function dataStatus(type=GET_COUNTRY_STATE_CITY_LOADING,status=false)
{
    return {
        type:type,
        isloading:status 
      };

}