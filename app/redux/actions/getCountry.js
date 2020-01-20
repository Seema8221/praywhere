// import axios from '../tokenConf';
import axios from 'axios';
export const GET_COUNTRY_STATE_CITY_REQUEST = 'GET_COUNTRY_STATE_CITY_REQUEST';
export const GET_COUNTRY_STATE_CITY_LOADING = 'GET_COUNTRY_STATE_CITY_LOADING';
export const GET_COUNTRY_STATE_CITY_LOADED = 'GET_COUNTRY_STATE_CITY_LOADED';

// //Get Country List
// export function getCountry(){
   
//     let  result ={status:false,'messageeeeeeeeeee':''};
//     return function(dispatch) {
//          axios.get('https://praywhere.up2mark.com/api/getcountries')
//         .then((response)=>{

//              console.log('Getting Country List', response);
           
//             if(response.status === 200)
//             {
//                 console.log('Status',response.data.status);
//             }
//             else{
//                 console.warn('Some Error Occured', response.status);
//                 result.status = false;
//             }
//             dispatch(CountryProps(response)); 
//             dispatch(dataStatusCountry(GET_COUNTRY_STATE_CITY_LOADED, true)); 
            

//         }).catch(function(error){
//             if(error.response){
//                 // console.log('error.response.data', error.response.data);
//                 alert(error.response.data.message);
//                 // console.log('error.response.status', error.response.status);

//             }});
//             return result;
//     }
// }





//Get Country List OnSearch








export function getCountryOnSearch(name){
   console.log('name', name)
    let  result ={status:false,'messageeeeeeeeeee':''};
    return function(dispatch) {
         axios.get('https://praywhere.up2mark.com/api/getcountries?value=' + name)
        .then((response)=>{

             console.log('Getting Country List', response);
           
            if(response.status === 200)
            {
                console.log('Status',response.data.status);
            }
            else{
                console.warn('Some Error Occured', response.status);
                result.status = false;
            }
            dispatch(CountryProps(response)); 
            dispatch(dataStatusCountry(GET_COUNTRY_STATE_CITY_LOADED, true)); 
            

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
function CountryProps(data)
{
 
    return {
        type: GET_COUNTRY_STATE_CITY_REQUEST,
        payloadCountry: data
      };

}

/******** Loading Status *********/
export function dataStatusCountry(type=GET_COUNTRY_STATE_CITY_LOADING, status=false)
{
    return {
        type:type,
        isloadingStateCity:status 
      };

}