import React from 'react';
import { View, StyleSheet, Text, TouchableOpacity, ScrollView, Image, TextInput, AsyncStorage } from 'react-native';
import { AntDesign, Entypo } from '@expo/vector-icons';
import { Dropdown } from 'react-native-material-dropdown';
import { Divider } from 'react-native-elements';
import CalendarStrip from 'react-native-calendar-strip';
import { prayerTimeDataGet, setPrayerTimrProp, dataStatus } from '../redux/actions/prayerTime';
import { connect } from 'react-redux';
import moment from 'moment';
import Geolocation from 'react-native-geolocation-service';
import Geocoder from 'react-native-geocoding';
import Loader from '../components/Loader';
var cityGlobal;
var gettingNextPray;
var R = [];
var text;

class PrayerTime extends React.Component {
    constructor(props) {
        super(props);

    }

    async componentDidMount() {
        var long = await AsyncStorage.getItem('longitude');
        var latt = await AsyncStorage.getItem('latitude');
        Geocoder.init("AIzaSyDB89wvfQUZwyqPTkcsCNmYdCrHcLqEHEU");
        console.log('long', long);
        console.log('latt', latt);
        console.log('longPrayer', Number(long).toFixed(2));
        console.log('longPrayer', long.slice(1, 1));
        console.log('lattPrayer', Number(latt).toFixed(2));

        Geocoder.from(Number(latt).toFixed(2), Number(long).toFixed(2))
            .then(json => {
                console.log('json', json);
                // var addressComponent = json.results[0].address_components[0];
                var add = json.results[0].formatted_address;
                var value = add.split(",");
                // console.log('value', value);
                count = value.length;
                country = value[count - 1];
                state = value[count - 2];
                city = value[count - 3];
                console.log('cityData', city);
                cityGlobal = city;
                console.log('cityGlobalINNNN', cityGlobal);

                //Get Date
                var date = new Date().getDate();
                console.log('date', date);
                var month = new Date().getMonth() + 1;
                console.log('month', month);
                var year = new Date().getFullYear();
                console.log('year', year);
                var totalDate = date + '-' + month + '-' + year;
                console.log('totalDate', totalDate);
                console.log('cityDataaaaaaaaaaaaaaaaa', cityGlobal);
                this.props.prayerTimeDataGet(cityGlobal, totalDate);
                this.props.dataStatus();
            })
            .catch(error => console.warn(error));

    }
    getSelectedDate = (e) => {
        console.log('e', e._d);
        var dateString = e._d;
        var dateObj = new Date(dateString);
        var momentObj = moment(dateObj);
        var momentString = momentObj.format('DD-MM-YYYY');
        console.log('momentString', momentString);
        console.log('getSelectedDate', cityGlobal);
        this.props.prayerTimeDataGet(cityGlobal, momentString);


    }
    render() {
        const { navigate } = this.props.navigation;
        const { payload, isloadingComplete } = this.props;
        var getDateAll = '';
        console.log('payloadRender', payload);
        console.log('isloadingCompleteInRender', isloadingComplete);
        let prayerData = [];
        if (isloadingComplete) {
            prayerData = payload.length === 0 ? [] : payload.data
            // console.log('Prayerdata', prayerData);


        }
        console.log('Prayerdata', prayerData);
        let itemsArray = [];
        const comArr = [];
         const curTime = new Date();
         console.log('curTime', curTime);

         //Get Current Time   
         var minutes = curTime.getMinutes();
         if(minutes < 10){
             console.log('minute', '0' + minutes)

         }        
         const timeWithoutAmPm = curTime.getHours() + ":" + minutes;
         console.log('timeWithoutAmPm', timeWithoutAmPm);
            
         var AfterCalTime =  curTime.getHours() + ":" + minutes;
         console.log('AfterCalTime', AfterCalTime);

         var amPm = AfterCalTime > 12 ? "pm" : 'am';
          console.log('amPm', amPm);

         //Exact Time
         var addAmPmTime = AfterCalTime + ' ' + amPm;
         console.log('addAmPmTime', addAmPmTime);




         for (x in itemsArray) {
            text = itemsArray[x];
            console.log('text', text);       
            var arrTwo = [];



        }
                    //Get Current Time            
                    var getMonthVar = curTime.getMonth()+1;

                    console.log('getMonthVar', getMonthVar);


           //Get Current Date
           var getCurrentDate = curTime.getFullYear() + "-" + getMonthVar + "-" + curTime.getDate();
           console.log('getCurrentDate', getCurrentDate);

         //Exact Time
         var addAmPmTime = AfterCalTime + ' ' + amPm;
         console.log('addAmPmTime', addAmPmTime);

       
        if (!isloadingComplete) {
            // itemsArray = payload.length <= 0 ? [] : payload.data.items;
            console.log('payload.length');

        }
        else {
            itemsArray = payload.length <= 0 ? [] : payload.data.items;
        console.log('itemsArray', itemsArray[0].fajr.slice(0, -6));
           

            if(itemsArray[0].fajr.slice(0, -6) > 6)
            {
                getDateAll = itemsArray[0].fajr;
                console.log('getDateAll1', getDateAll);

            }
            else if(itemsArray[0].shurooq.slice(0, -6) > 7){
                getDateAll = itemsArray[0].shurooq;
                console.log('getDateAll2', getDateAll);
            }
            else if (itemsArray[0].dhuhr.slice(0, -6) > 1)
            {
                getDateAll = itemsArray[0].dhuhr;
                console.log('getDateAll3', getDateAll);
            }
            else if (itemsArray[0].asr.slice(0, -6) > 5){
                getDateAll = itemsArray[0].asr;
                console.log('getDateAll4', getDateAll);

            }
            else if(itemsArray[0].maghrib.slice(0, -6) > 7){
                getDateAll = itemsArray[0].maghrib;
                console.log('getDateAll5', getDateAll);

            }
            else if (itemsArray[0].isha.slice(0, -6) > 8){
                getDateAll = itemsArray[0].isha;
                console.log('getDateAll6', getDateAll);

            }
            else{
                console.log('Not Comparison');
            }
        }


      

     
        // for(obj in itemsArray)
        // {
        //     console.log('itemsArray[obj]', itemsArray[0].fajr + ' ' + itemsArray[0].shurooq  + ' ' + itemsArray[0].dhuhr  + ' ' + itemsArray[0].asr  + ' ' + itemsArray[0].maghrib  + ' ' + itemsArray[0].isha);
        //     comArr.push(itemsArray[0].fajr + ' ' + itemsArray[0].shurooq  + ' ' + itemsArray[0].dhuhr  + ' ' + itemsArray[0].asr  + ' ' + itemsArray[0].maghrib  + ' ' + itemsArray[0].isha);
          
        // }
        // console.log('comArr', comArr);

        
        //Code To check time difference
        var  timeEnd= comArr
        console.log('timeEnd', timeEnd);
        var timeStart = addAmPmTime
        console.log('timeStart', timeStart);
        
        
        
            // var diff = (timeEnd - timeStart) / 60000; //dividing by seconds and milliseconds
            // console.log('diff', diff);
            // var minutes = diff % 60;
            // var hours = (diff - minutes) / 60;
            
           
        

    


       
       

        return (
            <ScrollView style={{ paddingVertical: 0 }}>
                {!isloadingComplete ? <Loader /> :
                    <View>
                        <Image style={styles.askBgImage} source={require('../../assets/Images/ask-qus.png')} />

                        <View style={styles.askQuesShadow}>
                            <View style={styles.container}>
                                <View style={styles.askQuesWrapper}>
                                    {/* <Text style={styles.leftIconCss}>
                                                
                                                        <AntDesign name="arrowleft" style={{fontSize:25}} onPress={() => this.props.navigation.goBack()} />
                                                
                                                </Text> */}
                                    {/* <Text style={styles.askQuesTitle}>Prayer Times</Text> */}


                                    <Text style={{ color: '#fff', fontSize: 25, marginTop: 45, marginRight: 15 }}>
                                        {prayerData.city}
                                        <Text style={{ color: '#fff', fontSize: 20, fontWeight: 'bold', marginTop: 45 }}>   {prayerData.country}</Text>
                                        {/* <Entypo name="edit" style={{ fontSize: 20, color: '#fff' }} /> */}
                                       
                                    </Text>
                                    <Text style={{ color: '#fff', marginTop: 15, fontSize: 18 }}>Next Prayer</Text>
                                    <Text style={{ color: '#fff', fontSize: 20, fontWeight: 'bold', marginTop: 15 }}>
                                        <AntDesign name="clockcircle" style={{ fontSize: 20, color: '#fff', marginRight:10 }} />  
                                        {' '+ timeEnd}
                                    </Text>

                                </View>

                            </View>
                        </View>

                        <View style={styles.row}>


                            <View style={{ backgroundColor: '#F5F5F5', flex: 1 }}>

                                <CalendarStrip onDateSelected={this.getSelectedDate} style={{ height: 100, paddingTop: 20, paddingBottom: 10 }} daySelectionAnimation={{ type: 'border', duration: 200, borderWidth: 1, borderHighlightColor: '#000' }} />

                            </View>

                        </View>

                        {itemsArray.slice(0, 1).map((data) => (

                            <View style={[styles.column, { marginTop: 20 }]}>

                                <View>

                                    <View style={styles.redColumn}>
                                        <View style={styles.yellowColumn}>
                                            <Text>fajr</Text>

                                        </View>


                                        <View style={[styles.yellowColumn, { alignItems: 'flex-end' }]}>
                                            <Text>{data.fajr} <AntDesign name="sound" style={{ fontSize: 20, paddingTop: 30, paddingLeft: 20 }} /></Text>


                                        </View>



                                    </View>

                                    <Divider style={{ backgroundColor: '#EEF0EF', height: 1, width: '100%', marginTop: 20 }} />


                                    <View style={styles.redColumn}>
                                        <View style={styles.yellowColumn}>
                                            <Text>Dhuhr</Text>

                                        </View>


                                        <View style={[styles.yellowColumn, { alignItems: 'flex-end' }]}>
                                            <Text>{data.dhuhr} <AntDesign name="sound" style={{ fontSize: 20, paddingTop: 25, paddingLeft: 20 }} /></Text>


                                        </View>
                                    </View>
                                    <Divider style={{ backgroundColor: '#EEF0EF', height: 1, width: '100%', marginTop: 20 }} />


                                    <View style={styles.redColumn}>
                                        <View style={styles.yellowColumn}>
                                            <Text>Asr</Text>

                                        </View>


                                        <View style={[styles.yellowColumn, { alignItems: 'flex-end' }]}>
                                            <Text>{data.asr} <AntDesign name="sound" style={{ fontSize: 20, paddingTop: 25, paddingLeft: 20 }} /></Text>


                                        </View>



                                    </View>
                                    <Divider style={{ backgroundColor: '#EEF0EF', height: 1, width: '100%', marginTop: 20 }} />


                                    <View style={styles.redColumn}>
                                        <View style={styles.yellowColumn}>
                                            <Text>Maghrib</Text>

                                        </View>


                                        <View style={[styles.yellowColumn, { alignItems: 'flex-end' }]}>
                                            <Text>{data.maghrib} <AntDesign name="sound" style={{ fontSize: 20, paddingTop: 25, paddingLeft: 20 }} /></Text>


                                        </View>



                                    </View>
                                    <Divider style={{ backgroundColor: '#EEF0EF', height: 1, width: '100%', marginTop: 20 }} />


                                    <View style={styles.redColumn}>
                                        <View style={styles.yellowColumn}>
                                            <Text>Isha'a</Text>

                                        </View>


                                        <View style={[styles.yellowColumn, { alignItems: 'flex-end' }]}>
                                            <Text>{data.isha} <AntDesign name="sound" style={{ fontSize: 20, paddingTop: 25, paddingLeft: 20 }} /></Text>


                                        </View>



                                    </View>
                                    <Divider style={{ backgroundColor: '#EEF0EF', height: 1, width: '100%', marginTop: 20 }} />
                                    <View style={styles.redColumn}>
                                        <View style={styles.yellowColumn}>
                                            <Text>shurooq</Text>

                                        </View>


                                        <View style={[styles.yellowColumn, { alignItems: 'flex-end' }]}>
                                            <Text>{data.shurooq} <AntDesign name="sound" style={{ fontSize: 20, paddingTop: 25, paddingLeft: 20 }} /></Text>


                                        </View>



                                    </View>
                                </View>

                            </View>

                        ))}
                    </View>
                }

            </ScrollView>

        )
    }
}

//  export default PrayerTimes;
function mapStateToProps(state) {
    const { payload, isloadingComplete } = state.prayerTimeReducer;
    console.log('state.prayerTimeReducer', state.prayerTimeReducer);
    return {
        payload: payload,
        isloadingComplete: isloadingComplete
    }

}
export default connect(mapStateToProps, { prayerTimeDataGet, setPrayerTimrProp, dataStatus })(PrayerTime);


const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 10,
        paddingLeft: 10,
        paddingRight: 10,


    },
    column: {
        flex: 1,
        flexDirection: 'column',
        width: '100%',
        paddingTop: 4,
        paddingBottom: 9,


    },
    redColumn: {
        flexDirection: 'row',
        padding: 15,


    },
    yellowColumn: {
        flexDirection: 'column',
        flex: 1
    },
    row: {
        flex: 1,
        flexDirection: 'row',


    },

    askBgImage: {
        height: 250,
        position: 'relative'
    },
    askQuesShadow: {
        height: 250,
        width: '100%',
        backgroundColor: '#F36523',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        opacity: 0.8
    },
    askQuesWrapper: {
        flex: 1,
        marginTop: 20,
        alignItems: 'center'
    },
    askQuesTitle: {
        color: '#ffffff',
        fontSize: 21,
        fontWeight: 'bold'
    },
    leftIconCss: {
        color: '#fff',
        fontSize: 30,
        position: 'absolute',
        left: -40

    },

})