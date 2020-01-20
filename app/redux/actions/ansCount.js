import axios from 'axios';
export const ANS_COUNT_REQUEST = 'ANS_COUNT_REQUEST';
export const ANS_COUNT_LOADING = 'ANS_COUNT_LOADING';
export const ANS_COUNT_LOADED = 'ANS_COUNT_LOADED';


export function ansCountSubmit(id){
    console.log('id', id);

     let  result ={status:false,'messageeeeeeeeeee':''};
     return function(dispatch) {
          axios.get('https://praywhere.up2mark.com/api/countanswers?ask_question_id=' + id)
         .then((response)=>{
 
              console.log('Getting Total Ans Count', response);
            
             if(response.status === 200)
             {
                 console.log('Status',response.data.status);
             }
             else{
                 console.warn('Some Error Occured', response.status);
                 result.status = false;
             }
             dispatch(ansCountProps(response)); 
             dispatch(dataStatusAnsCount(ANS_COUNT_LOADED, true)); 
             
 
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
function ansCountProps(data)
{
 
    return {
        type: ANS_COUNT_REQUEST,
        payloadAnsCount: data
      };

}

/******** Loading Status *********/
export function dataStatusAnsCount(type=ANS_COUNT_LOADING, status=false)
{
    return {
        type:type,
        isloadingAnsCount:status 
      };

}