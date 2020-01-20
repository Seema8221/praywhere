import React, { Component } from 'react';
import { Image, View, Text, Dimensions, ImageBackground } from 'react-native';
import { Grid, Col, Row } from 'react-native-easy-grid';
import { Magnetometer, ScreenOrientation } from 'expo-sensors'
const { height, width } = Dimensions.get('window');
import {prayerTimeDataGet, setPrayerTimrProp, dataStatus} from '../redux/actions/prayerTime';
import { connect } from 'react-redux';
import moment from 'moment';
var qiblaValue;
class QiblaPointer extends Component {

    constructor() {
        super();
        this.state = {
            magnetometer: '0',
        };
    }

    componentWillMount() {
        //ScreenOrientation.allow(ScreenOrientation.Orientation.PORTRAIT_UP);
    };

    componentDidMount() {
        this._toggle();
        var date = new Date().getDate();
        console.log('date', date);
        var month = new Date().getMonth()+1;
        console.log('month', month);
        var year = new Date().getFullYear();
        console.log('year', year);
        var totalDate = date + '-' + month + '-' + year;
        console.log('totalDate', totalDate);
        this.props.prayerTimeDataGet(totalDate);
        this.props.dataStatus();
    };

    componentWillUnmount() {
        this._unsubscribe();
    };

    _toggle = () => {
        if (this._subscription) {
            this._unsubscribe();
        } else {
            this._subscribe();
        }
    };

    _subscribe = async () => {
        // console.log('I am Here', magnetometer);
        this._subscription = Magnetometer.addListener((data) => {
            console.log('data', data);
            this.setState({ magnetometer: this._angle(data) });
        });
    };

    _unsubscribe = () => {
        this._subscription && this._subscription.remove();
        this._subscription = null;
    };

    _angle = (magnetometer) => {
     
        if (magnetometer) {
            let { x, y, z } = magnetometer;
            

            if (Math.atan2(y, x) >= 0) {
                angle = Math.atan2(y, x) * (180 / Math.PI);
                console.log('angle1',  angle);
            }
            else {
                angle = (Math.atan2(y, x) + 2 * Math.PI) * (180 / Math.PI);
                console.log('angle2', angle);
            }
        }

        return Math.round(angle);
    };

    _direction = (degree) => {
        console.log('degree', degree);
        if (degree >= 22.5 && degree < 67.5) {
            return 'NE';
        }
        else if (degree >= 67.5 && degree < 112.5) {
            return 'E';
        }
        else if (degree >= 112.5 && degree < 157.5) {
            return 'SE';
        }
        else if (degree >= 157.5 && degree < 202.5) {
            return 'S';
        }
        else if (degree >= 202.5 && degree < 247.5) {
            return 'SW';
        }
        else if (degree >= 247.5 && degree < 292.5) {
            return 'W';
        }
        else if (degree >= 292.5 && degree < 337.5) {
            return 'NW';
        }
        else {
            return 'N';
        }
    };
  
    // Match the device top with pointer 0° degree. (By default 0° starts from the right of the device.)
    _degree = (magnetometer) => {

        return magnetometer - 90 >= 0 ? magnetometer - 90 : magnetometer + 271;
    };
        
    render() {
        console.log('magnetometerRender', this.state.magnetometer);
        const {payload, isloadingComplete} = this.props;
        console.log('payloadRender', payload);
        console.log('isloadingCompleteInRender', isloadingComplete);
        let qiblaDirection = [];
        if(isloadingComplete){
            qiblaDirection = payload.length === 0 ? [] : payload.data
        }
        console.log('qiblaDirection', qiblaDirection.qibla_direction);
        qiblaValue = qiblaDirection.qibla_direction;
        console.log('qiblaValue', qiblaValue);
        console.log('this.state.magnetometer', this.state.magnetometer);
        return (
         

            <Grid>
                  {/* <ImageBackground source={require('../../assets/Images/add-design.png')} style={{ width: '100%'}}> */}
                     <Row style={{ alignItems: 'center' }} size={.9}>
                        <Col style={{ alignItems: 'center' }}>
                            <Text
                                style={{
                                    color: '#fff',
                                    fontSize: height / 26,
                                    fontWeight: 'bold'
                                }}>{this._direction(this.state.magnetometer)}
                            </Text>
                        </Col>
                    </Row> 
                  

                     <Row style={{ alignItems: 'center' }} size={.1}>
                        <Col style={{ alignItems: 'center' }}>
                            <View style={{ position: 'absolute', width: width, alignItems: 'center', top: 0 }}>
                                <Image source={require('../../assets/Images/compass_pointer.png')} style={{
                                    height: height / 26,
                                    resizeMode: 'contain'
                                }} />
                            </View>
                        </Col>
                    </Row>

                    <Row style={{ alignItems: 'center' }} size={2}>
                        <Text style={{
                            color: '#fff',
                            fontSize: height / 27,
                            width: width,
                            position: 'absolute',
                            textAlign: 'center'
                        }}>

                        </Text>

                    <Col style={{ alignItems: 'center' }}>

                        <Image source={require('../../assets/Images/qibladirection.png')} style={{
                            height: width - 100,
                            justifyContent: 'center',
                            alignItems: 'center',
                            resizeMode: 'contain',
                            transform: [{ rotate: 360 - this.state.magnetometer + 'deg' }]
                            
                        }} />

                    </Col>
                </Row>
                {/* </ImageBackground> */}

            </Grid>

        );
    };
}

function mapStateToProps(state){
    const {payload, isloadingComplete} = state.prayerTimeReducer;
    console.log('state.qiblaPointer', state.prayerTimeReducer);
    return{
        payload:payload,
        isloadingComplete:isloadingComplete
    }

}
export default connect(mapStateToProps,{prayerTimeDataGet, setPrayerTimrProp, dataStatus})(QiblaPointer);