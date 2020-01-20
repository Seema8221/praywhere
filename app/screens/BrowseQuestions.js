import React from 'react';
import { View, StyleSheet, Text, TouchableOpacity, ScrollView, Image, ImageBackground, TouchableHighlight, TextInput, AsyncStorage} from 'react-native';
import BadgeCom from '../components/Badge';
import Button from '../components/Button';
import ViewAnsVotesMark from '../components/ViewAnsVotesMark';
import { Divider } from 'react-native-elements';
import { Dropdown } from 'react-native-material-dropdown';
import { Searchbar } from 'react-native-paper';
import {QuestionGetBrowseScreen, dataStatus, setHomeProp} from '../redux/actions/homeScreen';
import { connect } from 'react-redux';
import {NavigationEvents} from 'react-navigation';
import Loader from '../components/Loader';
import {openCloseDataGet, openCloseProps, dataStats} from '../redux/actions/openCloseResolved';
import { Entypo} from '@expo/vector-icons';
import { Badge } from 'react-native-elements';
import {getAnswerDisplay, setAnswerProp, dataStatusAnsDislay} from '../redux/actions/answerScreen';
import {quesViewCount, quesViewCountProps, dataStatusViewCount} from '../redux/actions/quesViewCount';
import {communityQuestionSkipNumber, setCommunityProp, communityQuesStatus} from '../redux/actions/communityQues';

var localValue;
var valueLocal = 5;
var dataAll = 'all';
var clickStatusSend='';
var callEventState='';

class BrowseQuestions extends React.Component{
    state = {
        firstQuery: '',
    };

    async componentDidMount(){
        clickStatusSend= dataAll;
      await AsyncStorage.setItem('intialValue', valueLocal.toString());
       localValue = await AsyncStorage.getItem('intialValue');
       console.log('localValue', localValue);
       console.log('Browse Screen');
    //    this.props.QuestionGetBrowseScreen(localValue);
       await this.props.communityQuestionSkipNumber(clickStatusSend, localValue);
       await this.props.dataStatus();
       await this.props.quesViewCount();
       await this.props.dataStatusViewCount();
    //    this.props.communityQuestionGet('all');
    //    this.props.communityQuesStatus();
    }
    backNavigationApiCall= async ()=>{
        localValue = await AsyncStorage.getItem('intialValue');
        this.props.communityQuestionSkipNumber(clickStatusSend, localValue);
        this.props.dataStatus();
    }
     // Tab Events
     statusEvent= async (e)=>{
        callEventState= e;
        localValue = await AsyncStorage.getItem('intialValue');
        console.log('localValue', localValue);
        console.log('Calling Open Status Data', e);
        this.props.communityQuestionSkipNumber(callEventState, localValue);
        this.props.communityQuesStatus(); 
    }
    nextQuestionGet= async()=>{   
        localValue = parseInt(localValue) +  5;
        console.log('eeeeeeeeeeeeeeeeee', localValue);
        this.props.communityQuestionSkipNumber(callEventState, localValue);
        this.props.communityQuesStatus();
    }
   

    render(){
        const { firstQuery } = this.state;
        const {payload, isloadingComplete} = this.props;
        const {payloadOpenClose, isLoading} = this.props;
        const {payloadViewCount, isloadingCompleteViewCount} = this.props;
        const {payloadCommunity, isloadingCommunity} = this.props;
        console.log('this.props', this.props);
        console.log('payloadCommunity', payloadCommunity);

        let data = [{
            value: 'All',
          }, {
            value: 'Open',
          }, {
            value: 'Resolved',
          },
          {
            value: 'Closed',
          },
          {
            value: 'Unanswered',
          }
        
        ];
        const { navigate } = this.props.navigation;

        //Getting Question List
        let category = [];
        if (isloadingCommunity) {
            category = payloadCommunity.length <= 0 ? [] : payloadCommunity.data.message;
            console.log('payload.length', category);
        }
        else{
            console.log('Data Not Loading');
        }

        //Total Count Data
          let viewCount = [];
          if(isloadingCompleteViewCount){
              viewCount = payloadViewCount.length <= 0 ? [] : payloadViewCount.data.message;
            
          }
          else{
              console.log('Data Loading');
          }
          console.log('viewCount', viewCount.length);

        return(

                <View>
                    {/* Header Start */}
                        <View style={{ width: '100%', height: 110, flexDirection: 'row', backgroundColor:'#F36523', position:'relative', zIndex:10}}>
                            <View style={styles.container}>
                                    <View style={{flex:1, flexDirection:'row'}}>
                                        <View style={styles.headerContent}> 
                                            <TouchableHighlight onPress={() => { this.props.navigation.openDrawer()}}>
                                                <Entypo name="menu" style={[styles.menuIconCss, {backgroundColor: this.state.backgroundColor}]}/>
                                            </TouchableHighlight>
                                        
                                        </View>
                                        <View style={{flex:5, borderColor:'red'}}>
                                            <Text style={{color:'#fff', fontWeight:'normal', fontSize:18, textAlign:'center', paddingTop:25, paddingRight:40}}>Community Questions</Text>
                                        </View>
                                    </View>

                                    {/* Tab Code  Start*/}
                                    <View style={styles.headerCenter}>
                            
                                        <Text style={styles.headerTitleCss}>{this.props.title}</Text>
                                        <View style={[styles.row, {marginTop:5}]}>
                                            <Text style={[styles.tabCss, {borderTopLeftRadius:5, borderBottomLeftRadius:5}]} onPress={()=>this.statusEvent('all')}>
                                                All
                                            </Text>
                                            <Text style={[styles.tabCss, {marginLeft:1, marginRight:1, position:'relative'}]} onPress={()=>this.statusEvent('open')}>
                                                Open
                                            
                                            
                                            </Text>
                                                <Badge status="primary" containerStyle={{ position: 'absolute', top: 6, left:63, zIndex:2, padding:0}}/>
                                            
                                            <Text style={[styles.tabCss, {marginRight:1, position:'relative'}]} onPress={()=>this.statusEvent('resolved')}>
                                                Resolved
                                            </Text>
                                                <Badge status="success" containerStyle={{ position: 'absolute', top: 6, left:130, zIndex:2, padding:0}}/>
                                            <Text style={[styles.tabCss, {marginRight:1, position:'relative'}]} onPress={()=>this.statusEvent('closed')}>
                                                Closed
                                            </Text>
                                                <Badge status="warning" containerStyle={{ position: 'absolute', top: 5, right:90, zIndex:2, padding:0}}/>
                            
                                            <Text style={[styles.tabCss, {borderTopRightRadius:5, borderBottomRightRadius:5, position:'relative'}]} onPress={()=>this.statusEvent('unanswered')}>
                                                Unanswered
                                            </Text>
                                                <Badge status="error" containerStyle={{ position: 'absolute', top: 5, right:0, zIndex:2, padding:0}}/>
                            
                            
                                        </View>
                                    </View> 
                    
                                    {/* Tab Code End */}
                                <View style={styles.headerContentRight}>
                                
                                </View>
                                
                            </View>
                            
                        </View>
                    {/* Header End */}
                      <NavigationEvents onDidFocus={this.backNavigationApiCall} />
                    <ScrollView contentContainerStyle={styles.contentContainer}>
                       {!isloadingComplete ? <Loader/> : 
                            <View style={styles.container}>
                                    <View style={styles.headerSearch}>
                              
                                {/* <Searchbar
                                    style={{borderRadius:25}}
                                        placeholder="Search"
                                        onChangeText={query => { this.setState({ firstQuery: query }); }}
                                        value={firstQuery}
                                />
                                */}
                        
                               {/* <View style={styles.rightSort}>
                                   <Dropdown
                                       label='Sort By'
                                       data={data}
                                       containerStyle={{width:'100%', padding:0, margin:0, alignSelf:'flex-start'}}
                                       onSelect={}
                                   />

                                </View> */}

                            </View>
                                        
                                        {category.map((data)=>(
                                            <View style={styles.row}>                             
                                                        <View style={styles.columnProfile}>
                                                            <View style={styles.blueColumn}>
                                                                <Image  style={styles.userImage} source={{uri:data.image}} />
                                                            </View>

                                                        </View>
                                                    <View style={styles.columnBadge}>
                                                        <View style={styles.redColumn}>
                                                            <BadgeCom status="success" value={data.status}  />
                                                            {/* <Text style={{fontSize:12, marginLeft:10}}>  {data.created_at}</Text> */}
                                                        </View>
                                                        <TouchableOpacity onPress = {() => navigate('View', {itemId:data.id})} style={styles.row}> 
                                                            <Text style={{fontSize:16, fontWeight: 'bold', color:'#551A8B'}}> {data.description}</Text> 
                                                        </TouchableOpacity>
                                                        <View style={styles.redColumn}>
                                                
                                                                <View style={[styles.yellowColumn, {marginTop:2}]}>
                                                                    <TouchableOpacity style={styles.circleCss}>
                                                                        <Text style={styles.txtPadding}>
                                                                            {viewCount.length}</Text>
                                                                    </TouchableOpacity>
                                                                
                                                                    <Text style={styles.votes}>
                                                                        view
                                                                    </Text>
                                                                
                                                                </View>
                                                                <View style={[styles.yellowColumn, {justifyContent: 'center', alignItems: 'center', marginLeft:10, marginRight:10}]}>
                                                                    {/* <ViewAnsVotesMark/>
                                                                    
                                                                        <Text style={[styles.votes, {textAlign:'center'}]}>
                                                                            answers
                                                                        </Text> */}
                                                                        <TouchableOpacity style={styles.circleCss}>
                                                                            {/* <TouchableOpacity style={styles.circleCss} onPress={()=> navigate('Answer', {itemId: data.id})}> */}
                                                                                <Text style={styles.txtPadding}>
                                                                                    {/* {category.length} */}
                                                                                    {data.ans === null ? 0 : data.ans}
                                                                                </Text>
                                                                        </TouchableOpacity>
                                                            
                                                                        <Text style={[styles.votes, {textAlign:'center'}]}>
                                                                            answers
                                                                        </Text>
                                                                
                                                                </View>
                                                            <View style={styles.yellowColumn}>
                                                                <ViewAnsVotesMark/>
                                                        
                                                            <Text style={styles.votes}>votes</Text>
                                                    
                                                            </View>
                                                    </View>
                                                        
                                                        {/* </View> */}
                                                    </View>
                                                    <Divider style={{ backgroundColor: '#EEF0EF', height:1, width:'100%'}} />
                                        
                                            </View>
                                        ))}
                                            <TouchableOpacity onPress={this.nextQuestionGet}>
                                                    <Text style={styles.viewMoreBtn}>
                                                        View More
                                                    </Text>
                                            </TouchableOpacity>       
                                    </View>
                       }
                    </ScrollView>
                        <View style={styles.mainviewStyle}>
                       
                                        {/* <View style={styles.footer}> */}
                                            {/* <Text>sd vk sd vks kv ksd vfeofoeuhuejnejnfjekfnwefewnfnenfwj</Text> */}
                                            
                                                    <TouchableOpacity onPress={()=>this.props.navigation('AskQuestion')}>
                                                        <TouchableOpacity onPress = {() => navigate('AskQuestion')} style={{padding:40}}> 
                                                                <ImageBackground source={require('../../assets/Images/add-design-arrow.png')} style={{height:50, width:100, position:'absolute', top:10,  right:-30, zIndex:99999999999999999}}>
                                                    
                                                                    <View style={{position:'absolute', top:0, padding:10}}>
                                                                    
                                                                        <Text style={{color:'#fff', fontSize:12, alignSelf:'center',width:85}}>Ask a question</Text>
                                                                    
                                                                    </View>
                                                                </ImageBackground>
                                                        </TouchableOpacity> 
                                                        <TouchableOpacity onPress = {() => this.props.navigation('AskQuestion')}>
                                                            <Image  style={{height:50, width:50, position:'absolute', right:-45, top:-30, padding:0}} source={require('../../assets/Images/question-mark.png')} />
                                                        </TouchableOpacity>   
                                                    </TouchableOpacity>
                                                
                                        {/* </View> */}
               
                                </View> 
                </View>
        )
    }
}

function mapStateToProps(state){
    const { payload, isloadingComplete } = state.homeReducer;
    const {payloadOpenClose, isLoading} = state.getOpenCloseReducers;
    const{payloadViewCount, isloadingCompleteViewCount} = state.getViewCountReducer;
    const{payloadCommunity, isloadingCommunity} = state.communityReducer;
    console.log('stateBrowseData', state.homeReducer);
    console.log('OpenCloseData', state.getOpenCloseReducers);
    console.log('TotalCount', state.getViewCountReducer);
    console.log('state.communityReducer', state.communityReducer);

    return{
        payload:payload,
        isloadingComplete:isloadingComplete,
        payloadOpenClose:payloadOpenClose,
        isLoading:isLoading,
        payloadViewCount:payloadViewCount,
        isloadingCompleteViewCount:isloadingCompleteViewCount,
        payloadCommunity:payloadCommunity,
        isloadingCommunity:isloadingCommunity,
    }
    
}
export default connect(mapStateToProps,{QuestionGetBrowseScreen, dataStatus, setHomeProp, openCloseDataGet, openCloseProps, dataStats, getAnswerDisplay, setAnswerProp, dataStatusAnsDislay, quesViewCount, quesViewCountProps, dataStatusViewCount, setCommunityProp, communityQuesStatus, communityQuestionSkipNumber})(BrowseQuestions);

// export default BrowseQuestions;



const styles = StyleSheet.create({
    contentContainer: {
        // paddingVertical: 30
        paddingBottom:30
    },
    container: {
         flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 10,
        paddingLeft:10,
        paddingRight: 10,
    },
    row:{
        flex:1,
        flexDirection: 'row',
        flexWrap: 'wrap',
        width: '100%',
        paddingTop:4,
        paddingBottom:9

    },
    columnProfile:{
        flex: 1,
        flexDirection: 'column',
        padding:10

    },
    columnBadge:{
        flex: 5,
        flexDirection: 'column'

    },
    column:{
        flex: 2,
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
    },
    redColumn:{
        flexDirection: 'row',
        alignContent:'flex-start',
    },
    
    yellowColumn:{
        flexDirection: 'column',
        alignContent:'flex-start',
    },
    votes:{
        fontSize:12,
        padding:2,
    },
 
    userImage:{
        height:50,
        width:50,
        borderRadius:50,
    },
    headerSearch:{
        flex:1,
        flexDirection:'column',
        width:'100%',
        paddingLeft:10,
        paddingRight:10
    },
    rightSort:{
        flex:1,
        flexDirection:'column',
        width:'100%',

    },

    mainviewStyle: {
        // flex: 1,
        // position: 'absolute',
        // flexDirection: 'column',
        // marginBottom:100,

        // alignItems: 'center',
        // justifyContent: 'center',
        
        position: 'absolute',
        bottom: 130,
        // left: 10,
        right: 50,
        borderRadius: 10,    
      },
      footer: {
        position: 'absolute',
        flex:1,
        right: 60,
        bottom: 30,
        flexDirection:'row',
        alignItems:'center',
      
      },
      bottomButtons: {
        alignItems:'center',
        justifyContent: 'center',
        flex:1,
      },
      footerText: {
        color:'white',
        fontWeight:'bold',
        alignItems:'center',
        fontSize:18,
      },
      textStyle: {
        alignSelf: 'center',
        color: 'orange'
      },
      scrollViewStyle: {
        borderWidth: 2,
        borderColor: 'blue'
    },
    viewMoreBtn: {
        color: '#fff',
        borderRadius: 20,
        backgroundColor: '#F26422',
        paddingTop: 7,
        paddingBottom: 7,
        paddingLeft: 15,
        paddingRight: 15,
        width: 150,
        textAlign: 'center',
        marginTop:20,
        marginBottom:100,
      },
    


      headerContent:{
        flex: 1,
        // marginBottom:20
    },
    headerCenter:{
        flex:6,
        alignItems: 'center',
        justifyContent: 'center',
         marginTop:20,
    },
    headerTitleCss:{
        color:'#fff',
        fontSize:18,
        fontWeight:'bold',
    },
    headerContentRight:{
        flex: 1,
    },

    menuIconCss:{
        fontSize:33,
        color: '#fff',
        paddingTop:20,
        paddingLeft:5,
        paddingRight:5,
        paddingBottom:10
    },

    tabCss:{
        padding:8,
        color:'#fff',
        backgroundColor:'rgba(175, 73, 25, .9)',
        height:30,
        fontSize:12

    },
    circleCss: {
        borderWidth:1,
        borderColor:'#EEEFF3',
        borderRadius:50,
        height:30,
        width:30
    },
    txtPadding:{
        fontSize:12,
        padding:5
    }
});