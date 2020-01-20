// import axios from 'axios';
// import {AsyncStorage} from 'react-native';
// export const LOGIN_MY_REQUEST = 'LOGIN_MY_REQUEST';
// export const LOGIN_LOADING = 'LOGIN_LOADING';
// export const LOGIN_LOADED = 'LOGIN_LOADED';




// export async function createLoginService(data){
   
//     console.log('data', data);
//     let  result ={status:false,'message':''};

//     console.log('result', result);
    
//     await axios.post('https://praywhere.up2mark.com/api/login', data).then((response)=>{
       
//         console.log('response', response);
//         console.log('responseToken', response.data.access_token);
//         AsyncStorage.setItem('responseToken', JSON.stringify(response.data.access_token));

//         AsyncStorage.getItem('responseToken')
//         .then((token) => {
//            const tokenResult = JSON.parse(token);
//            console.log('Getting Token From Local Storage', tokenResult);
//          });

       
//         if(response.status === 200){
//             console.log('Successfully Login');
           
//             alert('Successfully Login');
//         }
//         else{
//             console.log('Login Fail');
//             alert('Login Fail');

//         }
//         dispatch(setLoginProps(data));
//         dispatch(dataStatus(LOGIN_LOADED, true));
//     }).catch(function(error){
//         if(error.response){
//             console.log('error.response.data', error.response.data);
//             alert(error.response.data.message);
//             console.log('error.response.status', error.response.status);

//         }

//     });
//     return result;
// }


// /****Setting Props*****/
// export function setLoginProps(data){
//     return{
//         type:LOGIN_MY_REQUEST,
//         payload:data
//     }

// }

// /*****Loading Status*******/
// export function dataStatus(type = LOGIN_LOADING, status = false){
//     return{
//         type:type,
//         isLoadingComplete:status
//     }

// } 