import { combineReducers } from 'redux';
import {registerReducer} from './register';
import {loginReducer} from './login';
import {submitPrayerReducer} from './SubmitPrayerForm';
import {homeReducer} from './homeScreen';
import {askQuestionReducer} from './askQuestion';
import {submitAnswerReducer} from './submitAnswer';
import {featuredReducer} from './featuredPlaces';
import {myProfielReducer} from './myProfile';
import {getCountryReducer} from './getCountry';
import {getStateReducer} from './getState';
import {getCityReducer} from './getCity';
import {feedBackReducer} from './feedBack';
import {forgetReducer} from './forgetPassword';
import {prayerTimeReducer} from './prayerTime';
import {answerReducer} from './answerScreen';
import {logOutReducer} from './logOut';
import {getUserDetailReducer} from './getUserDetail';
import {getOpenCloseReducers} from './openCloseResolved';
import {getViewCountReducer} from './quesViewCount';
import {communityReducer} from './communityQues';
import {inviteFormReducer} from './inviteForm';
import {votingReducer} from './votingClick';
import {getAnsCountReducer} from './ansCount';
export default combineReducers({
    registerReducer, loginReducer, submitPrayerReducer, homeReducer, askQuestionReducer,
     submitAnswerReducer, featuredReducer, myProfielReducer, getCountryReducer,
      getStateReducer, getCityReducer, feedBackReducer, forgetReducer, prayerTimeReducer,
      answerReducer, logOutReducer, getUserDetailReducer, getOpenCloseReducers, getViewCountReducer,
    communityReducer, inviteFormReducer, votingReducer, getAnsCountReducer})