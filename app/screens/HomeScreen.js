import React from 'react';
import {View, StyleSheet, Text, ImageBackground, TouchableOpacity, ScrollView, Image, RefreshControl } from 'react-native';
import BadgeCom from '../components/Badge';
import ViewAnsVotesMark from '../components/ViewAnsVotesMark';
import { Divider } from 'react-native-elements';
import {homeDataQuestionGet, dataStatus, setHomeProp} from '../redux/actions/homeScreen';
import {featuredPlaces, setHomePropFeatured, dataStatusFeatured} from '../redux/actions/featuredPlaces';
import {quesViewCount, quesViewCountProps, dataStatusViewCount} from '../redux/actions/quesViewCount';
import {votingDataSubmit, votingDataProp, votingDataStatus} from '../redux/actions/votingClick';
import {ansCountSubmit, ansCountProps, dataStatusAnsCount} from '../redux/actions/ansCount';
import {connect} from 'react-redux';
import Loader from '../components/Loader';
import {NavigationEvents} from 'react-navigation';
var ansCountArr;

class HomeScreen extends React.Component{
    constructor(props){
        super(props);
    

    }
    state = {
        motionData: [],
        count: 0,
        loaderStatus:false,
    };
  
    componentDidMount(){
        this.props.dataStatus();
        this.props.homeDataQuestionGet();
        this.props.featuredPlaces();
        this.props.dataStatusFeatured();
        this.props.quesViewCount();
        this.props.dataStatusViewCount();
        this.props.ansCountSubmit(ansCountArr);
        this.props.dataStatusAnsCount();
        
    }
    backNavigationApiCall=()=>{
        console.log('Api Callllllllllllllllllll');
        this.props.dataStatus();
        this.props.homeDataQuestionGet();
        this.props.featuredPlaces();
        this.props.dataStatusFeatured();

    }
    voteClick=(id)=>{
        console.log("Voting", id.itemId);
        voreData={
            question_id:id.itemId,
            answer_id:65,
            form:'votequestions',
        }
        votingDataSubmit(voreData);

    }
    
    
      
      
    render(){
        const {payload, isloadingComplete} = this.props;
        const { payloadFeatured, isloading} = this.props;
        const {payloadViewCount, isloadingCompleteViewCount} = this.props;
        console.log('payloadViewCount', payloadViewCount);
        console.log('featuredPlacessssssssssssss', payloadFeatured);
        console.log('isloading', isloading);
        const { navigate } = this.props.navigation;
        console.log('Home Navigation this.props.navigation', this.props.navigation);

        //Getting Featured Places Data
        let featuredPlacesArr = [];
        if(isloading){
            featuredPlacesArr = payloadFeatured.length <= 0 ? [] : payloadFeatured.data.message;
        }
        console.log('featuredPlacesArr', featuredPlacesArr.length);


        //Getting Question List
        let category = [];
        if (isloadingComplete) {
            category = payload.length <= 0 ? [] : payload.data.message;
            console.log('payload.length', category);
            console.log('payload.data.message', payload.data.message);

            for(var a in payload.data.message){
                console.log('a', payload.data.message[a].id);
                ansCountArr = payload.data.message[a].id;

            }

        }
        //Getting Total View
        let viewCount = [];
        if(isloadingCompleteViewCount){
            viewCount = payloadViewCount.length <= 0 ? [] : payloadViewCount.data.message;
          
        }
        else{
            console.log('Data Loading');
        }
    

        return(
                 <ImageBackground source={require('../../assets/Images/header.png')} style={{ width: '100%'}}>
                     <NavigationEvents onDidFocus={this.backNavigationApiCall} />
                    <ScrollView contentContainerStyle={styles.contentContainer} >
                    {!isloadingComplete ? <Loader/> :
                            <View style={styles.container}>
                                    
                                {category.map((dataDynamic)=>(
                                    <View style={styles.row}>
                                            <View style={styles.row}>
                                                <View style={styles.columnProfile}>
                                                        <View style={styles.blueColumn}>
                                                            <Image  style={styles.userImage} source={{uri:dataDynamic.image}} />
                                                        </View>

                                                    </View>
                                                <View style={styles.columnBadge}>
                                                <View style={styles.redColumn}>
                
                                                    <BadgeCom status="success" value={dataDynamic.status} />
                                                    <Text style={{fontSize:12, marginLeft:10}}> {dataDynamic.updated_at}</Text>
                                                </View>
                                                <TouchableOpacity onPress = {() => navigate('View', {itemId: dataDynamic.id})}>
                                                    <Text style={{fontSize:16, fontWeight: 'bold', color:'#551A8B'}}> {dataDynamic.description}</Text>
                                                </TouchableOpacity>
                                                <View style={styles.redColumn}>
                                                  
                                                        <View style={styles.yellowColumn}>
                                                                <TouchableOpacity style={styles.circleCss}>
                                                                    <Text style={styles.txtPadding}>
                                                                        {viewCount.length}</Text>
                                                                </TouchableOpacity>
                                                            
                                                                <Text style={styles.votes}>
                                                                    view
                                                                </Text>
                                                        </View>
                                                        <View style={[styles.yellowColumn, {justifyContent: 'center', alignItems: 'center', marginLeft:10, marginRight:10}]}>
                                                            {/* <ViewAnsVotesMark/> */}
                                                                <TouchableOpacity style={styles.circleCss}>
                                                                    <Text style={styles.txtPadding}>
                                                                        {dataDynamic.ans === null ? 0 : dataDynamic.ans}
                                                                    </Text>
                                                                </TouchableOpacity>
                                                            
                                                                <Text style={[styles.votes, {textAlign:'center'}]}>
                                                                    answers
                                                                </Text>
                                                        
                                                        </View>
                                                    <View style={styles.yellowColumn}>
                                                                <TouchableOpacity style={styles.circleCss} onPress={()=>this.voteClick({itemId: dataDynamic.id})}>
                                                                    <Text style={styles.txtPadding}>
                                                                        26</Text>
                                                                </TouchableOpacity>
                                                
                                                        <Text style={styles.votes}>votes</Text>
                                            
                                                    </View>
                                            </View>
                                                
                                                {/* </View> */}
                                            </View>
                                                {/* <View style={styles.column}>

                                                    <View style={styles.redColumn}>
                                                        <View style={styles.yellowColumn}>
                                                        <ViewAnsVotesMark/>
                                                            
                                                                <Text style={styles.votes}>view</Text>
                                                        
                                                        </View>
                                                        <View style={styles.yellowColumn}>
                                                            <ViewAnsVotesMark/>
                                                            
                                                                <Text style={styles.votes}>answers</Text>
                                                        
                                                        </View>
                                                        <View style={styles.yellowColumn}>
                                                        <ViewAnsVotesMark/>
                                                            
                                                                <Text style={styles.votes}>votes</Text>
                                                        
                                                        </View>
                                                    </View>

                                                </View> */}
                                    
                                                <Divider style={{ backgroundColor: '#EEF0EF', height:1, width:'100%'}} />
                                            
                                        </View>
                                    </View>
                                ))}
                                                <TouchableOpacity onPress={() => navigate('BrowseQuestions')}>
                                                    <Text style={styles.viewMoreBtn}>
                                                        View More
                                                    </Text>
                                                </TouchableOpacity>
                                                  {/* <TouchableOpacity>
                                                    <Text style={styles.viewMoreBtn}>
                                                        View More
                                                    </Text>
                                                </TouchableOpacity> */}

                                {/* Featured Prayer Places */}
                                <Divider style={{ backgroundColor: '#EEF0EF', height:2, width:'100%', marginTop:40, shadowOpacity: 0.7, elevation: 1}} />
                            
                                                <Text style={styles.titlePadding}>
                                                    Featured Prayer Places
                                                </Text>
                                                
                                                
                                                        {featuredPlacesArr.map((featured)=>(
                                                        
                                                            <View style={styles.column}>
                                                            
                                                                <TouchableOpacity onPress={() => navigate('FeaturedDetail', {featuredId: featured.id})}>
                                                                    <View style={styles.featuredBox}>
                                                                        
                                                                            <Image  style={styles.featuredImage} source={{uri:featured.image}}  />
                                                                        
                                                                            <Text style={styles.boxTextTitle}>
                                                                                {featured.subject}
                                                                            
                                                                            </Text>
                                                                            <Text style={{fontSize:14, color:'#6A6B6E', marginBottom:5, padding:0}}>
                                                                                    {featured.address}
                                                                            </Text>
                                                                            <Text style={styles.DateBadge}>
                                                                                    {featured.updated_at}
                                                                            </Text>
                                                                        
                                                                    </View>
                                                                </TouchableOpacity>
                                                            </View>
                                                        
                                                        ))} 
                                                    
                                            <TouchableOpacity onPress={() => navigate('FeaturedList')} style={{marginTop:30}}>
                                                <Text style={styles.viewMoreBtn}>
                                                    View More
                                                </Text>
                                            </TouchableOpacity>
                                    
                            </View>
                    }
                    </ScrollView>
                </ImageBackground>
        );
    }
}

const styles = StyleSheet.create({
    contentContainer: {
        paddingVertical: 30,
        borderTopLeftRadius:100,
        backgroundColor:'#fff'
    },
    container: {
         flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        // paddingTop: Constants.statusBarHeight,
        paddingLeft:10,
        paddingRight: 10,
        // backgroundColor:'#fff'
        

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
        padding:2

    },
    
    yellowColumn:{
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop:10
       
    
    },
    votes:{
        fontSize:9,
        marginTop:12,
        padding:2

    },
    featuredBox:{
        height:180,
        width:300,
        borderColor:'#E3E3E3',
        borderBottomEndRadius:7,
        borderBottomStartRadius:7,
        borderTopLeftRadius:7,
        borderTopRightRadius:7,
        marginTop:90,
        alignItems: 'center',
        justifyContent: 'center',
        position:'relative',
        elevation:4,
        shadowOffset: { width: 0, height: 1 },
        shadowColor: "#EAEAEA",
        shadowOpacity: 0.8,
        shadowRadius: 2,
    },
    featuredImage:{
        height:150,
        width:270,
        marginTop:-100,
        borderRadius:10,
        // resizeMode:'center',
    },
    titlePadding:{
        paddingTop:80,
        paddingBottom:20,
        fontSize:17,
        fontWeight: 'bold',
        color:'#6B6B6E'

    },
    boxTextTitle:{
        paddingTop:0,
        paddingBottom:0,
        fontSize:20,
        fontWeight: 'bold',
        color:'#6B6B6E'

    },
    DateBadge:{
        fontSize:10,
        color:'#fff',
        backgroundColor:'#F36523',
        paddingTop:5,
        paddingBottom:5,
        paddingLeft:10,
        paddingRight:10,
        borderTopLeftRadius:10,
        borderBottomLeftRadius:10,
        position:'absolute',
        right:2,
        bottom:5
    },
    userImage:{
        height:50,
        width:50,
        // resizeMode: 'contain',
        borderRadius:50,
    },
    txtSize:{
        fontSize:8,
        textAlign:'left',
        
    },
    flexCss:{
        flex:1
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
        marginBottom:20,
    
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

function mapStateToProps(state) {
    const { payload, isloadingComplete } = state.homeReducer;
    const{payloadFeatured, isloading} = state.featuredReducer;
    const{payloadViewCount, isloadingCompleteViewCount} = state.getViewCountReducer;
    const {payloadAnsCount, isloadingAnsCount} = state.getAnsCountReducer;
    console.log('TotalCount', state.getViewCountReducer);
    console.log('payload', state.homeReducer);
    console.log('featuredPayload', state.featuredReducer);

  
    return {
      payload: payload,
      isloadingComplete: isloadingComplete,
      payloadFeatured:payloadFeatured,
      isloading:isloading,
      payloadViewCount:payloadViewCount,
      isloadingCompleteViewCount:isloadingCompleteViewCount,
      payloadAnsCount:payloadAnsCount,
      isloadingAnsCount:isloadingAnsCount,

    }
  }
  export default connect(mapStateToProps, {
    homeDataQuestionGet, dataStatus, setHomeProp, featuredPlaces, dataStatusFeatured, setHomePropFeatured, quesViewCount, quesViewCountProps, dataStatusViewCount, votingDataSubmit, votingDataProp, votingDataStatus, ansCountSubmit, ansCountProps, dataStatusAnsCount
  })(HomeScreen);
  