import { Button, PageHeader, Table } from "antd";
import React, { useEffect } from "react";
import { connect } from "react-redux";
import { useNavigate } from "react-router-dom";
import PageLabel from "../../Components/PageLabel";
import * as actions from './../../redux/teachers/actions';

const columns = [
    {
        title: 'Teacher Name',
        dataIndex: 'name',
        key: 'teacherName',
        sorter: (a, b) => a.name.length - b.name.length,
        sortDirections: ['ascend', 'descend', 'ascend']
    },
    {
        title: 'Phone Number',
        dataIndex: 'phone_num',
        key: 'phoneNumber',
        width: '20%'
    }
];

function Teachers(props) {
    const navigate = useNavigate();

    useEffect(() => {
        props.getTeachers();
    }, []);

    let teachers = props.teachers;

    const toDetails = (record) => {
        navigate('/teachers/' + record.id, { state: record });
    }

    return (
        <div>
            {/* <PageLabel name="All Teachers" /> */}
            <PageHeader title='Teachers' />
            <Table
                rowKey="id"
                columns={columns}
                dataSource={teachers ?? []}
                onRow={(record, rowIndex) => {
                    return {
                        onClick: event => toDetails(record)
                    };
                }}
            />
            <div style={{ height: '100px' }}></div>
            <Button
                style={{ position: 'absolute', right: '60px' }}
                type="primary"
                onClick={() => navigate('/teacher/create')}
            >Add Teacher</Button>
            <div style={{ height: '160px' }}></div>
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
          actions.getTeachers()
        )
      },
    }
  }

export default connect(mapStateToProps, mapDispatchToProps)(Teachers);