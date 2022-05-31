import { Button, PageHeader, Table } from "antd";
import React, { useEffect } from "react";
import { connect } from "react-redux";
import { useNavigate } from "react-router-dom";
import PageLabel from "../../Components/PageLabel";
import * as classRoomsActions from './../../redux/classrooms/actions';

const columns = [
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


function Classrooms(props) {
  const navigate = useNavigate();

  useEffect(() => {
    props.getClassrooms();
  }, [])

  const classRooms = props.classrooms;

  const toDetails = (record) => {
    // console.log(record);
    navigate('/classrooms/' + record.id, { state: record });
  }

  return (
    <div>
      {/* <PageLabel name="All ClassRooms" /> */}
      <PageHeader title='ClassRooms' />
      <Table
        rowKey="id"
        columns={columns}
        dataSource={classRooms ?? []}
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
        onClick={() => navigate('/classroom/create')}
      >
        Add Classroom
      </Button>

      <div style={{ height: '180px' }}></div>
    </div>
  );
}

const mapStateToProps = state => {
  return {
    classrooms: state.classroomsReducer.classrooms,
  }
}

const mapDispatchToProps = dispatch => {
  return {
    getClassrooms: () => {
      dispatch(
        classRoomsActions.getCalssrooms()
      )
    },
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(Classrooms);