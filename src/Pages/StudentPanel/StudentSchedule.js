import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { connect } from "react-redux";
import { Table, Typography, Image, PageHeader, Row, Col, Divider } from "antd";
import * as classRoomsActions from './../../redux/classrooms/actions';
import * as scheduleActions from './../../redux/schedule/actions';
import Spinner from "../../Components/Spinner";

const days = [{ name: 'Sunday' }, { name: 'Monday' }, { name: 'Tuesday' }, { name: 'Wednesday' }, { name: 'Thursday' }]

function StudentSchedule(props) {

    useEffect(() => {
        // props.getClassrooms();
        // props.getSchedule({
        //     //classroom_id: location.state.id
        // });
    }, [])

    const classRooms = props.classrooms;
    const schedule = props.schedule;

    let currentClassroom = null;
    if (classRooms) {
       // currentClassroom = classRooms.find(c => c.id === location.state.id);
    }

    let scheduleColumns = [];
    //if (schedule) {
        scheduleColumns = [
            {
                title: 'Day',
                dataIndex: 'day',
                key: 'day',
            },
            {
                title: 'First Session',
                dataIndex: '1',
                key: 'fs',
            },
            {
                title: 'Second Session',
                dataIndex: '2',
                key: 'ss',
            },
            {
                title: 'Third Session',
                dataIndex: '3',
                key: 'ts',
            },
            {
                title: 'Fourth Session',
                dataIndex: '4',
                key: 'fos',
            },
            {
                title: 'Fifth Session',
                dataIndex: '5',
                key: 'fis',
            },
            {
                title: 'Sixth Session',
                dataIndex: '6',
                key: 'ss',
            },
            {
                title: 'Seventh Session',
                dataIndex: '7',
                key: 'ses',
            },
            {
                title: 'Eigth Session',
                dataIndex: '8',
                key: 'es',
            },
        ]
    //}

    return ( 
        //(currentClassroom ?
            <div>
                <Row style={{ paddingLeft: '20px' }}>
                    <Col span={16}>
                        <PageHeader title="My Schedule"/>
                        <Divider />
                        <Table
                            rowKey="day"
                            //style={{ width: '900px'}}
                            columns={scheduleColumns}
                            //dataSource={schedule ?? []}
                            pagination={false}
                        />
                    </Col>
                    <Col push={1}>
                    <div style={{ height: '40px' }}></div>
                        <Image
                            preview={false}
                            width={400}
                            src="/Schedule-amico.png"
                        />
                    </Col>
                </Row>
            </div>
            //: <Spinner />)
    );
}

const mapStateToProps = state => {
    return {
        classrooms: state.classroomsReducer.classrooms,
        schedule: state.scheduleReducer.schedule,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        getClassrooms: () => {
            dispatch(
                classRoomsActions.getCalssrooms()
            )
        },
        getSchedule: (payload) => {
            dispatch(
                scheduleActions.getSchedule(payload)
            )
        },
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(StudentSchedule);
