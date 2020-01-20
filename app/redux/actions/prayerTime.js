// import axios from '../tokenConf';
import axios from 'axios';
export const PRAYER_TIME_REQUEST = 'PRAYER_TIME_REQUEST';
export const PRAYER_TIME_LOADING = 'PRAYER_TIME_LOADING';
export const PRAYER_TIME_LOADED = 'PRAYER_TIME_LOADED';

//Home Question Actions
export function prayerTimeDataGet(city, totalDate){
    
    function ltrim(city)
    {
      return city.replace(/^\s+/g, '');
    }
    var cityName = ltrim(city);
    var apiUrl = 'http://muslimsalat.com/'+cityName+'/weekly/'+totalDate+'/true.json'
    console.log('totalDate', totalDate);
    console.log('cityRedux', cityName);
   
    let  result ={status:false,'messageeeeeeeeeee':''};
    return function(dispatch) {
         axios.get(apiUrl)
        .then((response)=>{
            console.log('afterResponse', totalDate);

             console.log('Getting Prayer Time Data', response);
            dispatch(setPrayerTimrProp(response)); 
            dispatch(dataStatus(PRAYER_TIME_LOADED, true)); 
            if(response.status === 200)
            {
                console.log('Status',response.data.status);
            }
            else{
                console.warn('Some Error Occured', response.status);
                result.status = false;
            }
        
            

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
function setPrayerTimrProp(data)
{
 
    return {
        type: PRAYER_TIME_REQUEST,
        payload: data
      };

}

/******** Loading Status *********/
export function dataStatus(type=PRAYER_TIME_LOADING,status=false)
{
    return {
        type:type,
        isloadingComplete:status 
      };

}