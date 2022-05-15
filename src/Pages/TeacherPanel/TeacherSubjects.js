import { Table } from 'antd';
import PageLabel from "../../Components/PageLabel";
import { React, useEffect } from "react";
import { connect } from "react-redux";
import * as teacherSubjectActions from '../../redux/teacherPanel/actions';
import * as teacherActions from './../../redux/teachers/actions';
import { PropertySafetyOutlined } from '@ant-design/icons';

function TeacherSubjects(props) {
    useEffect(() => {
        const user = props.user;
        //props.getTeachers();
    }, []);

    let teacherSubjects = props.teacherSubjects;

    const columns = [
        {
            title: 'Subject Name',
            dataIndex: 'name',
            key: 'subjectName',
        }];

    return (
        <div>
            <PageLabel name="All Teacher Subjects" />
            <Table
                rowKey="id"
                style={{ width: '50%' }}
                columns={columns}
                dataSource={teacherSubjects}
            />
        </div>
    );
}

const mapStateToProps = state => {
    return {
        teachers: state.teachersReducer.teachers,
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
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(TeacherSubjects);
