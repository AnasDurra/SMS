import { Divider, Table } from 'antd';
import PageLabel from "../../Components/PageLabel";
import { React, useEffect } from "react";
import { connect } from "react-redux";
import * as teacherSubjectActions from '../../redux/teacherPanel/actions';
import * as teacherClassroomActions from '../../redux/teacherPanel/actions';
import * as teacherActions from '../../redux/teachers/actions';

function TeacherPanel(props) {

    useEffect(() => {
        const user = props.user;
        props.getTeachers();
        props.getTeacherSubjects({
            teacher_id: user.data.id
        });
        //props.getTeacherClassrooms();
    }, []);

    const teacherSubjects = props.teacherSubjects;
    const teacherClassrooms = props.teacherClassrooms;

    const teacherSubjectscolumns = [
    {
        title: 'Name',
        dataIndex: 'name',
        key: 'subjectName',
    }];

    const teacherClassroomscolumns = [
        {
            title: 'Name',
            dataIndex: 'name',
            key: 'classroomName',
            sorter: (a, b) => a.name.length - b.name.length,
            sortDirections: ['ascend', 'descend', 'ascend']
        },
        {
            title: 'Capacity',
            dataIndex: 'capacity',
            key: 'capacity',
            width: '20%',
        }
    ];

    return ( 
            <div>
                <PageLabel name="All Teacher Subjects" />
                <Table
                    rowKey="id"
                    style={{width: '50%' }}
                    columns={teacherSubjectscolumns}
                    dataSource={ teacherSubjects ?? [] }
                    onRow={(record, rowIndex) => {
                        return {
                            
                        };
                    }}
                />
                <div style={{ height: '100px' }}></div>
                <PageLabel name="All Teacher ClassRooms" />
                <Table
                    rowKey="id"
                    style={{width: '80%'}}
                    columns={teacherClassroomscolumns}
                    dataSource={teacherClassrooms ?? [] }
                /> 
            </div>
    );
}

const mapStateToProps = state => {
    return {
        teacherSujects: state.teacherSubjectsReducer.teacherSubjects,
        teacherClassrooms: state.teacherClassroomsReducer.teacherClassrooms,
        teachers: state.teachersReducer.teachers,
        user: state.userReducer.user,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        getTeachers: () => {
            dispatch(
                teacherActions.getTeachers()
        )
        },
        getTeacherSubjects: (paylaod) => {
            dispatch(
                teacherSubjectActions.getTeacherSubjects(paylaod)
        )
        },
        getTeacherClassrooms: (paylaod) => {
            dispatch(
                teacherClassroomActions.getTeacherClassrooms(paylaod)
        )
        },
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(TeacherPanel);
