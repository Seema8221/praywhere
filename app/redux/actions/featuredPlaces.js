// import axios from '../tokenConf';
import axios from 'axios';
export const HOMESCREEN_FEATURED_PLACES_REQUEST = 'HOMESCREEN_FEATURED_PLACES_REQUEST';
export const HOMESCREEN_FEATURED_PLACES_LOADING = 'HOMESCREEN_FEATURED_PLACES_LOADING';
export const HOMESCREEN_FEATURED_PLACES_LOADED = 'HOMESCREEN_FEATURED_PLACES_LOADED';
export const HOMESCREEN_FAILED_LOAD  = 'HOMESCREEN_FAILED_LOAD';



//Featured Places
export function featuredPlaces(){

    let  result ={status:false,'messageeeeeeeeeee':''};
    return function(dispatch) {
         axios.get('https://praywhere.up2mark.com/api/featured_places?featured_id=2').then((response)=>{

            console.log('Getting featured Places', response);
         
            if(response.status === 200)
            {
                console.log('Status',response.data.status);
            }
            else{
                console.warn('Some Error Occured', response.data.status);
                result.status = false;
            }
            dispatch(setHomePropFeatured(response)); 
            dispatch(dataStatusFeatured(HOMESCREEN_FEATURED_PLACES_LOADED, true)); 
            

        }).catch(function(error){
            if(error.response){
                // console.log('error.response.data', error.response.data);
                alert(error.response.data.message);
                // console.log('error.response.status', error.response.status);

            }});
            return result;
     }

}

//Featured Detail Places List
export function featuredDetailPlaces(id){

    let  result ={status:false,'messageeeeeeeeeee':''};
    return function(dispatch) {
         axios.get('https://praywhere.up2mark.com/api/featured_places_id?id=' + id).then((response)=>{

             console.log('Getting featured Places Id', id);
            console.log('responseeeeeeeeeeeeeeeee', response);
            if(response.status === 200)
            {
                console.log('Status',response.data.status);
            }
            else{
                console.warn('Some Error Occured', response.data.status);
                result.status = false;
            }
            dispatch(setHomePropFeatured(response)); 
            dispatch(dataStatusFeatured(HOMESCREEN_FEATURED_PLACES_LOADED, true)); 
            

        }).catch(function(error){
            if(error.response){
                // console.log('error.response.data', error.response.data);
                alert(error.response.data.message);
                // console.log('error.response.status', error.response.status);

            }});
            return result;
     }

}


//Non Featured Places List
export function nonFeaturedPlaces(){

    let  result ={status:false,'messageeeeeeeeeee':''};
    return function(dispatch) {
         axios.get('https://praywhere.up2mark.com/api/featured_places?featured_id=1').then((response)=>{

             console.log('Getting Non featured Places', response);
         
            if(response.status === 200)
            {
                console.log('Status',response.data.status);
            }
            else{
                console.warn('Some Error Occured', response.data.status);
                result.status = false;
            }
            dispatch(setHomePropFeatured(response)); 
            dispatch(dataStatusFeatured(HOMESCREEN_FEATURED_PLACES_LOADED, true)); 
            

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
function setHomePropFeatured(data)
{
 
    return {
        type: HOMESCREEN_FEATURED_PLACES_REQUEST,
        payloadFeatured: data
      };

}

/******** Loading Status *********/
export function dataStatusFeatured(type=HOMESCREEN_FEATURED_PLACES_LOADING,status=false)
{
    return {
        type:type,
        isloading:status 
      };

}