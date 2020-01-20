import React from 'react';
GLOBAL.XMLHttpRequest = require('XMLHttpRequest');
import { StyleSheet, ActivityIndicator } from 'react-native';
import { createStackNavigator, createAppContainer, createDrawerNavigator, DrawerItems } from 'react-navigation';
import LandingPage from './app/screens/LandingPage';
import LoginScreen from './app/screens/LoginScreen';
import RegisterScreen from './app/screens/RegisterScreen';
import HomeScreen from './app/screens/HomeScreen';
import { Provider } from 'react-redux';
import { createStore, applyMiddleware } from 'redux';
import rootReducer from './app/redux/reducers';
import thunk from 'redux-thunk';
import Header from './app/components/Header';
// import Button from './app/components/Button';
// import AnotherHeader from './app/components/AnotherHeader';
import TextHeader from './app/components/TextHeader';
import FeaturedPlacesList from './app/screens/FeaturedPlacesList';
import FeaturedPlacesListDetail from './app/screens/FeaturedPlacesListDetail';
import BrowseQuestions from './app/screens/BrowseQuestions';
import AskQuestionForm from './app/screens/AskQuestionForm';
import SubmitPrayerPlace from './app/screens/SubmitPrayerPlace';
import FeedBackForm from './app/screens/FeedBackForm';
import PrayerTime from './app/screens/PrayerTimes';
import ViewQuestion from './app/screens/ViewQuestions';

import QiblaPointer from './app/screens/QiblaPointer';
import InviteForm from './app/screens/InviteForm';
// import Myprofile from './app/screens/MyProfile';
import MyNewProfile from './app/screens/MyNewProfile';
import ImagepickerClass from './app/screens/ImagePicker';
import AnswerScreen from './app/screens/AnswerScreen';
import LogOut from './app/screens/LogOut';
// import { MaterialCommunityIcons, Entypo, FontAwesome } from '@expo/vector-icons';
import { View } from 'react-native';
import * as Font from 'expo-font';
import { AppLoading} from 'expo';
// import FontAwesome from './node_modules/@expo/vector-icons/FontAwesome';
// import MaterialIcons from './node_modules/@expo/vector-icons/MaterialIcons';
import { Asset } from 'expo-asset';

const store = createStore(rootReducer, applyMiddleware(thunk));

const DrawerContent = (props) => (
  <View>
    <View
      style={{
        backgroundColor: '#DF5B1B',
        height: 40,
        alignItems: "flex-end",
        // justifyContent:'flex-start',
      }}
    >
      {/* <Icon name="md-menu" size={30} style={{padding:5}} color="white" onPress={() => this.props.navigation.navigate('Signupscreen')} /> */}
      <Entypo name="cross" size={30} style={{ padding: 5 }} color="white" onPress={() => this.props.navigation.navigate.closeDrawer()} />
    </View>
    <DrawerItems {...props} />
  </View>
)

const MainNavigator = createStackNavigator({
  Landing: {
    screen: LandingPage,
    navigationOptions: {
      header: null,
    }
  },
  Home: {
    screen: HomeScreen,
    navigationOptions: {
      header: props => <Header {...props} />,
    }
  },
  Profile: {
    screen: MyNewProfile,
    navigationOptions: {
      header: props => <TextHeader {...props} title="Profile" />,
      title: 'My Profile'
    }
  },

  ImagePick: {
    screen: ImagepickerClass,
    navigationOptions: {
      // header: props => <Header {...props} />,
      header: null
    }
  },

 PrayerTime: {
    screen: PrayerTime,
    navigationOptions: {
      header: null
    }
  },

  Invite:{
    screen:InviteForm,
    navigationOptions:{
      header: props => <Header {...props} />,
    }
  }, 
  BrowseQuestions: {
    screen: BrowseQuestions,
    navigationOptions: {
      // header: props => <AnotherHeader {...props}/>,
      header: null
    }

  },
 
  Login: {
    screen: LoginScreen,
    navigationOptions: {
      header: null
    }
  },
 
  AskQuestion: {
    screen: AskQuestionForm,
    navigationOptions: {
      headerTintColor: 'white',
      headerStyle: {
        backgroundColor: '#F36523',
        textAlign: 'center',
        elevation: 0
      },

      headerTitleStyle: {
        fontWeight: 'normal',
        color: '#ffffff',
        textAlign: "center",
        flex: 1,
        paddingRight: 35

      },
      title: 'Ask Question',
    }
  },



  QiblaPointer: {
    screen: QiblaPointer,

    navigationOptions: {

      headerTintColor: 'white',
      headerStyle: {
        backgroundColor: '#F36523',
        textAlign: 'center',
        backgroundColor: '#F36523',
        elevation: 0
      },

      headerTitleStyle: {
        fontWeight: 'normal',
        color: '#ffffff',
        textAlign: "center",
        flex: 1,
        paddingRight: 35

      },
      title: 'Qibla Direction Pointer',
    }

  },

 
  SubmitPrayer: {
    screen: SubmitPrayerPlace,
    navigationOptions: {

      headerTintColor: 'white',
      headerStyle: {
        backgroundColor: '#F36523',
        textAlign: 'center',
        backgroundColor: '#F36523',
        elevation: 0,
      },

      headerTitleStyle: {
        fontWeight: 'normal',
        color: '#ffffff',
        textAlign: "center",
        flex: 1,
        paddingRight: 35

      },
      title: 'Submit Prayer Place',
     
    }

  },

  Answer: {
    screen: AnswerScreen,
    navigationOptions: {

      headerTintColor: 'white',
      headerStyle: {
        backgroundColor: '#F36523',
        textAlign: 'center',
        backgroundColor: '#F36523',
        elevation: 0
      },

      headerTitleStyle: {
        fontWeight: 'normal',
        color: '#ffffff',
        textAlign: "center",
        flex: 1,
        paddingRight: 35

      },
      title: 'Answer',
    }
  },

  Register: {
    screen: RegisterScreen,
    navigationOptions: {
      header: null
    }
  },


  FeedBack: {
    screen: FeedBackForm,
    navigationOptions: {

      headerTintColor: 'white',
      headerStyle: {
        backgroundColor: '#F36523',
        textAlign: 'center',
        backgroundColor: '#F36523',
        elevation: 0
      },

      headerTitleStyle: {
        fontWeight: 'normal',
        color: '#ffffff',
        textAlign: "center",
        flex: 1,
        paddingRight: 35

      },
      title: 'Feedback',
    }
  },

  FeaturedList: {
    screen: FeaturedPlacesList,
    navigationOptions: {
      header: props => <Header {...props} />,
    }

  },

  FeaturedDetail: {
    screen: FeaturedPlacesListDetail,
    navigationOptions: {
      header: props => <Header {...props} />,
    }

  },

  View: {
    screen: ViewQuestion,
    navigationOptions: {
      headerTintColor: 'white',
      headerStyle: {
        backgroundColor: '#F36523',
        textAlign: 'center',
        color: '#fff',
        elevation: 0
      },
      headerTitleStyle: {
        fontWeight: 'normal',
        color: '#fff',
        textAlign: "center",
        flex: 1,
        paddingRight: 35

      },
      headerBackTitleStyle: {
        color: 'red',
      },
      title: 'View Question',
    }
  },

  FeaturedList: {
    screen: FeaturedPlacesList,
    navigationOptions: {
      header: props => <Header {...props} />,
    }

  },

  Logout: {
    screen: LogOut,
    navigationOptions: {
      header: null,
    }

  },

});


export const Drawer = createDrawerNavigator({
  MainNavigator: {
    screen: MainNavigator,
    navigationOptions: {
      title: '',

    },

  },

  Home: {
    screen: HomeScreen,
    // navigationOptions:{
    //   header: props => <Header {...props} />,
    //   title:'Home',
    // }
  },
  Profile: {
    screen: MyNewProfile,
    navigationOptions: {
      header: props => <TextHeader {...props}/>,
      
      title: 'My Profile'
    }

  },
  ImagePick: {
    screen: ImagepickerClass,
    navigationOptions: {
      header: props => <Header {...props} />,
    }
  },
  BrowseQuestions: {
    screen: BrowseQuestions,
    navigationOptions: {
      // header: props => <AnotherHeader {...props}/>,
      header: null,
      title: 'Community Questions',
    }

  },

  // AskQuestion:{
  //   screen:AskQuestionForm,
  //   navigationOptions: {
  //     navigationOptions:{
  //       header: props => <TextHeader title="Ask Question" />,
  //       title:'Ask Question'
  //     }
  //   }
  // },

  PrayerTime:{
    screen:PrayerTime,
    navigationOptions:{
      header: null,
      title:'Prayer Time'
    }
  },

  SubmitPrayer: {
    screen: SubmitPrayerPlace,
    navigationOptions: {
      header: props => <TextHeader title="Submit Prayer Place" />,
      title: 'Submit Prayer Place'
    }
  },


  QiblaPointer:{
    screen:QiblaPointer,
    navigationOptions:{
      header: props => <TextHeader title="Qibla Direction Pointer" />,
      title:'Qibla'

    }
  },


  // View:{
  //   screen:ViewQuestion,
  //   navigationOptions: {
  //     headerTintColor: 'white', 
  //     headerStyle: {  
  //     backgroundColor: '#F36523',
  //     textAlign:'center',
  //     color:'#fff',
  //     elevation:0
  //     }, 
  //     headerTitleStyle: {  
  //       fontWeight: 'normal', 
  //       color:'#fff' ,
  //       textAlign:"center", 
  //       flex:1,
  //       paddingRight:35

  //     }, 
  //     headerBackTitleStyle: {
  //       color: 'red',
  //     },
  //     title: 'View Question',
  //   }
  // },



  // Register:{
  //   screen:RegisterScreen,
  //   navigationOptions:{
  //     header:null,
  //     title:'SignUp'
  //   }
  // },


  FeedBack: {
    screen: FeedBackForm,
    navigationOptions: {
      header: props => <TextHeader title="Feedback" />,
      title: 'Feedback'
    }
  },
  // Login: {screen: LoginScreen,
  //   navigationOptions:{
  //     header:null,
  //     title:'Log In'
  //   }
  // },



  Logout: {
    screen: LogOut,

  },


},
  {
    // drawerWidth: 230,
    // contentComponent: DrawerContent,
    // drawerPosition: 'right',
    drawerOpenRoute: 'DrawerRightOpen',
    hideStatusBar: true,
    drawerBackgroundColor: '#DF5B1B',
    // overlayColor: 'transparent',
    TintColor: '#fff',
    contentOptions:
    {
      activeTintColor: '#fff',
      // activeBackgroundColor: '#41207b',
      labelStyle:
      {
        fontSize: 16,
        color: 'white',
        fontWeight: '200',
      },
    },
  }

);

const Appps = createAppContainer(Drawer);

export default class App extends React.Component {
  constructor(){
    super()
    this.state={
      fontLoaded:false
    }
  }

  async componentDidMount(){
      await Font.loadAsync({
        'Montserrat-Bold':require('./assets/fonts/Montserrat-Bold.ttf'),
        'Montserrat-Regular': require('./assets/fonts/Montserrat-Regular.ttf'),
        'Montserrat-Semi': require('./assets/fonts/Montserrat-SemiBoldItalic.ttf'),

      }).then(()=> this.setState( { fontLoaded: true } )  )
      
      
  }

  render() {
    console.log('this.state.fontLoaded',this.state.fontLoaded)
   
      return (

        <Provider store={store} dispatch={this.props.dispatch}>
          <Appps />
        </Provider>

      );
    

  }
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuIconCss: {
    fontSize: 35,
    color: '#fff',
    paddingTop: 5,
    paddingLeft: 5,
    paddingRight: 5,
  },
});
