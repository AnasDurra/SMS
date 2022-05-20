import React, { useEffect } from "react";
import { Descriptions, Button, Table, Typography, Row, Col } from 'antd';
import { useLocation, useNavigate } from "react-router-dom";
import { connect } from "react-redux";
import * as studentActions from './../../redux/Students/actions';
import * as absentsActions from './../../redux/absents/actions';
import DeleteConfirm from "../../Components/DeleteConfirm";
import Spinner from '../../Components/Spinner';
import { DeleteOutlined } from "@ant-design/icons";


function StudentDetails(props) {

    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        props.getStudents();
    }, [])

    let allStudents = [];
    if (props.students) {
        allStudents = props.students;
    }

    let currentStudent = null;
    currentStudent = allStudents.find(s => s.id === location.state.id);

    console.log(currentStudent);

    const handleDelete = (id) => {
        props.deleteStudent({
            id: id
        });
        navigate('/students');
    }

    const handleDeleteAbsent = (id) => {
        props.deleteAbsent({
            id: id
        });
        setTimeout(() => window.location.reload(true), 500);
    }

    const handleJustifyAbsent = (id) => {
        props.justifyAbsent({
            id: id
        });
        setTimeout(() => window.location.reload(true), 500);
    }

    const absentsColumns = [
        {
            title: 'Unjustified',
            dataIndex: 'date',
            key: 'absentDate',
            //   render: (record) => {
            //       console.log(record);
            //       return( record.is_justified === 0 ?
            //         <Typography>
            //             {record.date}
            //         </Typography>
            //     : null);
            //   }
        },
        {
            title: 'Actions',
            key: 'absentDelete',
            width: '30%',
            render: (record) => (
                <div>
                    <DeleteOutlined
                        style={{ paddingLeft: '5px' }}
                        onClick={() => handleDeleteAbsent(record.id)} />
                    <Button 
                        style={{ marginLeft: '8px' }} 
                        size="small"
                        onClick={() => handleJustifyAbsent(record.id)} 
                    >
                        Justify
                    </Button>
                </div>
            )
        },
    ];

    const absentsColumnsJ = [
        {
            title: 'Justified',
            dataIndex: 'date',
            key: 'absentDate',
        },
        {
            title: 'Actions',
            key: 'absentDelete',
            width: '25%',
            render: (record) => (
                <DeleteOutlined
                    style={{ paddingLeft: '20px' }}
                    onClick={() => handleDeleteAbsent(record.id)} />
            )
        },
    ];

    return (
        (currentStudent ?
            <div>
                <Descriptions title="Student Info : " layout="vertical" bordered>
                    <Descriptions.Item span={3} label="Student Name">{currentStudent.name}</Descriptions.Item>
                    <Descriptions.Item span={3} label="Class Name">{currentStudent.class.name}</Descriptions.Item>
                    <Descriptions.Item span={3} label="Address">{currentStudent.address}</Descriptions.Item>
                    <Descriptions.Item span={3} label="Phone Number">{currentStudent.phone_num}</Descriptions.Item>
                    <Descriptions.Item span={3} label="Absents">
                        <Row>
                            <Col span={8}>
                                <Table
                                    rowKey="id"
                                    dataSource={currentStudent.student.absents ?? []}
                                    columns={absentsColumns}
                                    pagination={false}
                                // style={{ width: '30%' }}
                                />
                            </Col>
                            <Col offset={1} span={8} >
                                <Table
                                    rowKey="id"
                                    dataSource={currentStudent.student.absents_j ?? []}
                                    columns={absentsColumnsJ}
                                    pagination={false}
                                // style={{ width: '30%' }}
                                />
                            </Col>
                        </Row>
                    </Descriptions.Item>
                </Descriptions>

                <div style={{ height: '30px' }}></div>
                <Button
                    style={{ position: 'absolute', right: '240px', width: '80px' }}
                    type="primary"
                    onClick={() =>
                        navigate('/student/' + currentStudent.id + '/edit',
                            { state: currentStudent }
                        )
                    }
                >
                    Edit
                </Button>
                <DeleteConfirm confirm={() => handleDelete(currentStudent.id)}>
                    <Button
                        style={{
                            position: 'absolute',
                            right: '100px',
                            background: '#ff4c4c',
                            borderColor: '#ff4c4c',
                        }}
                        type="primary"
                    >
                        Delete Student
                    </Button>
                </DeleteConfirm>
                <div style={{ height: '90px' }}></div>
            </div>
            : <Spinner />)
    );
}

const mapStateToProps = state => {
    return {
        classes: state.classesReducer.classes,
        students: state.studentsReducer.students,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        deleteStudent: (paylaod) => {
            dispatch(
                studentActions.deleteStudent(paylaod)
            )
        },
        getStudents: () => {
            dispatch(
                studentActions.getStudents()
            )
        },
        deleteAbsent: (paylaod) => {
            dispatch(
                absentsActions.deleteAbsent(paylaod)
            )
        },
        justifyAbsent: (paylaod) => {
            dispatch(
                absentsActions.justifyAbsent(paylaod)
            )
        },
    }

}

export default connect(mapStateToProps, mapDispatchToProps)(StudentDetails);