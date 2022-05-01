import { React, useEffect } from "react";
import { connect } from "react-redux";
import * as actions from '../../redux/Students/actions';
import * as filters from './StudentsFilter';
import PageLabel from "../../Components/PageLabel";
import { Table, Button } from "antd";
import { useNavigate } from "react-router-dom";

function Students(props) {

  const navigate = useNavigate();

  useEffect(() => {
    props.getStudents();
  }, [])

  const toDetails = (record) => {
    navigate('/students/' + record.id, { state: record });
  }

  const columns = [
    {
      title: 'Student Name',
      dataIndex: 'name', //which attribute to show from the object
      key: 'studentName', //column id
      sorter: (a, b) => a.name.length - b.name.length,
      sortDirections: ['ascend', 'descend', 'ascend'] //To prevent going to default
    },
    {
      title: 'Class Name',
      dataIndex: ['class', 'name'],
      key: 'className',
      filters: [
        { text: 'First Grade', value: 'First' },
        { text: 'Second Grade', value: 'Second' },
        { text: 'Third Grade', value: 'Third' },
        { text: 'Fourth Grade', value: 'Fourth' },
        { text: 'Fifth Grade', value: 'Fifth' },
        { text: 'Sixth Grade', value: 'Sixth' },
      ],
      onFilter: (value, record) => record.class.name.indexOf(value) !== -1,
    },
    {
      title: 'Phone Number',
      dataIndex: 'phone_num',
      key: 'phoneNumber',
      width: '20%'
    }
  ];

  const students = props.students;
  return (
    <div>
      <PageLabel name='All Students' />
      <Table
        rowKey='id'
        columns={columns}
        dataSource={students ?? []}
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
        onClick={() => navigate('/student/create')}
      >Add Student</Button>
      <div style={{ height: '100px' }}></div>
    </div>
  );
}

const mapStateToProps = state => {
  return {
    students: state.studentsReducer.students,
  }
}

const mapDispatchToProps = dispatch => {
  return {
    getStudents: () => {
      dispatch(
        actions.getStudents()
      )
    },
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(Students);