import React, { useEffect } from "react";
import { Divider, Table, Row, Col, PageHeader, Image, Typography } from 'antd';
import { useLocation, useNavigate } from "react-router-dom";
import { connect } from "react-redux";
import Spinner from '../../Components/Spinner';
import * as studentActions from '../../redux/Students/actions';
import * as parentsAction from '../../redux/parents/actions';

function StudentMarks(props) {

    useEffect(() => {
        props.getStudents();
    }, []);

    let currentStudent = null;
    const user = props.user;

    useEffect(() => {
        if (props.students.length) {
            currentStudent = props.students.find(s => s.id === user.data.id);
            props.getMarks({
                student_id: currentStudent.id
            });
        }
    }, [props.students]);

    let marksColumns = [
        {
            title: 'Subject',
            dataIndex: 'subject_name',
            key: 'sName',
        },
        {
            title: 'Activities',
            dataIndex: '1',
            key: 'A',
            render: (v) => {
                if(v == -1) {
                    // return <Typography style={{position: 'absolute', right: '75px'}}>-</Typography>
                    return <Typography>-</Typography>
                }
                return <Typography >{v}</Typography>
            }
        },
        {
            title: 'Quizzes',
            dataIndex: '2',
            key: 'B',
            render: (v) => {
                if(v == -1) {
                    // return <Typography style={{position: 'absolute', right: '75px'}}>-</Typography>
                    return <Typography>-</Typography>
                }
                return <Typography >{v}</Typography>
            }
        },
        {
            title: 'Midterm Exam',
            dataIndex: '3',
            key: 'C',
            render: (v) => {
                if(v == -1) {
                    // return <Typography style={{position: 'absolute', right: '75px'}}>-</Typography>
                    return <Typography>-</Typography>
                }
                return <Typography >{v}</Typography>
            }
        },
        {
            title: 'Final Exam',
            dataIndex: '4',
            key: 'D',
            render: (v) => {
                if(v == -1) {
                    // return <Typography style={{position: 'absolute', right: '75px'}}>-</Typography>
                    return <Typography>-</Typography>
                }
                return <Typography >{v}</Typography>
            }
        },
        {
            title: 'Sum',
            dataIndex: 'avg',
            key: 'E',
            render: (v) => {
                if(v == -1) {
                    // return <Typography style={{position: 'absolute', right: '75px'}}>-</Typography>
                    return <Typography>-</Typography>
                }
                return <Typography >{v}</Typography>
            }
        },
    ];

    return ( 
        //(currentStudent ?
            <div>
                <Row style={{ paddingLeft: '20px' }}>
                    <Col span={14}>
                        <PageHeader title="My Marks : "/>
                        <Divider />
                        <Table
                            rowKey="subject_name"
                            style={{ width: '800px' }}
                            columns={marksColumns}
                            dataSource={props.marks ?? []}
                            // onRow={(record) => {
                            // return {
                            //     onClick: event => console.log(record)
                            //     }
                            // }}
                            pagination={false}
                        />
                    </Col>
                    <Col push={1}>
                    <div style={{ height: '40px' }}></div>
                        <Image
                            preview={false}
                            width={400}
                            src="/Grades-pana.png"
                        />
                    </Col>
                </Row>
            </div>
            //: <Spinner />)
    );
}

const mapStateToProps = state => {
    return {
        students: state.studentsReducer.students,
        marks: state.parentsReducer.marks,
        user: state.userReducer.user,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        getStudents: () => {
            dispatch(
                studentActions.getStudents()
            )
        },
        getMarks: (payload) => {
            dispatch(
                parentsAction.getMarks(payload)
            )
        }
    }

}

export default connect(mapStateToProps, mapDispatchToProps)(StudentMarks);
