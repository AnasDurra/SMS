import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { connect } from "react-redux";
import { useNavigate } from "react-router-dom";
import * as classActions from '../../redux/classes/actions';
import * as teacherClassRoomsActions from './../../redux/teacherClassrooms/actions';
import * as teacherActions from './../../redux/teachers/actions';
import * as marksActions from '../../redux/teacherMarks/actions';
import { PageHeader, Table, Button, Input, Space } from "antd";
import { SearchOutlined } from "@ant-design/icons";

const columns = [
    {
        title: 'Student Name',
        dataIndex: 'student_name',
        key: 'name',
        filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) => {
            return (
                <div style={{ padding: 8 }}>
                    <Input
                        style={{ marginBottom: 8, display: 'block' }}
                        placeholder="Search For Student"
                        value={selectedKeys[0]}
                        onChange={(e) => {
                            setSelectedKeys(e.target.value ? [e.target.value] : []);
                            confirm({ closed: false });
                        }}
                        onPressEnter={() => {
                            confirm();
                        }}
                        onBlur={() => {
                            confirm();
                        }}
                    />
                    <Space>
                        <Button
                            size="small"
                            style={{ width: 90 }}
                            type="primary"
                            onClick={() => confirm()}
                            icon={<SearchOutlined />}
                        >
                            Search
                        </Button>
                        <Button
                            size="small"
                            style={{ width: '90px' }}
                            onClick={() => clearFilters({ confirm: true, closed: false })}
                        >
                            Reset
                        </Button>
                    </Space>
                </div>
            )
        },
        filterIcon: () => {
            return <SearchOutlined />
        },
        onFilter: (value, record) => {
            return record.student_name.toLowerCase().includes(value.toLowerCase());
        }
    },
    {
        title: 'Activities',
        dataIndex: '1',
        key: 'A',
    },
    {
        title: 'Quizzes',
        dataIndex: '2',
        key: 'B',
    },
    {
        title: 'Midterm Exam',
        dataIndex: '3',
        key: 'C',
    },
    {
        title: 'Final Exam',
        dataIndex: '4',
        key: 'D',
    },
    {
        title: 'Sum',
        dataIndex: 'avg',
        key: 'E',
    },
    
];

function TeacherViewMarks(props) {
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        props.getSubjectMarks({
            classroom_id: location.state.classroom_id,
            subject_id: location.state.subject_id
        })
    }, []);

    const subjectMarks = props.subjectMarks;

    console.log(subjectMarks);

    return(
        <div>
            <PageHeader onBack={() => navigate(-1)} title={location.state.subject_name + ' :'} />
            <Table
                columns={columns}
                dataSource={subjectMarks ?? []}
                rowKey="student_name"
                pagination={false} 
            />
        </div>
    );
}

const mapStateToProps = state => {
    return {
        user: state.userReducer.user,
        subjectMarks: state.teacherMarksReducer.subjectMarks,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        getSubjectMarks: (payload) => {
            dispatch(
                marksActions.getSubjectMarks(payload)
            )
        }
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(TeacherViewMarks);