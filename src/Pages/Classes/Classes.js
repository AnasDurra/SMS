import { React, useState, useEffect } from "react";
import { connect } from "react-redux";
import * as actions from '../../redux/classes/actions';

import { Table, Button, Typography, Divider } from "antd";
import { useNavigate } from "react-router-dom";
import NewClassModal from "./NewClassModal";

const dummy = [
  {
    id: '1',
    name: 'First Grade',
    subjects: [
      {
        id: '1',
        name: 'Math',
      },
      {
        id: '2',
        name: 'Physics',
      },
    ]
  },
  {
    id: '2',
    name: 'Second Grade',
    subjects: [

    ]
  },
  {
    id: '3',
    name: 'Third Grade',
    subjects: [

    ]
  },
  {
    id: '4',
    name: 'Fourth Grade',
    subjects: [

    ]
  },
  {
    id: '5',
    name: 'Fifth Grade',
    subjects: [

    ]
  }
];
const columns = [
  {
    title: 'Class Name',
    dataIndex: 'name',
    key: 'className',
    filters: [
      {
        text: 'Hadi',
        value: 'Fourth'
      }
    ],
    onFilter: (value, record) => record.name.indexOf(value) !== -1,
  }
];


function Classes(props) {

  useEffect(() => {
    props.getClasses();
    // eslint-disable-next-line
  }, []);
  console.log(props.classes.data);


  const navigate = useNavigate();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [dataSource, setDataSource] = useState(dummy);

  const toDetails = (record) => {
    navigate('/classes/' + record.id, { state: record });
  }

  const onCreate = (values) => {
    console.log('Recieved Vales: ', values);

    setDataSource([...dataSource, {'name': values.className, 'subjects': []}]);

    setIsModalVisible(false);
  }

  return (
    <div>
      <Typography style={{ fontSize: '40px' }}>All Classes</Typography>
      <Divider />
      <Table
        rowKey='id'
        dataSource={dataSource}
        columns={columns}
        pagination={false}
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
        onClick={() => setIsModalVisible(true)}
      >Add Class</Button>
      <div style={{ height: '100px' }}></div>

      <NewClassModal 
        visible={isModalVisible}
        onCreate={onCreate}
        onCancel={() => setIsModalVisible(false)}
      />
    </div>
  );
}

const mapStateToProps = state => {
  return {
    classes: state.classesReducer.classes,
    // loading: state.GuardsReducer.loading,

  }
}

const mapDispatchToProps = dispatch => {
  return {
    getClasses: () => {
      dispatch(
        actions.getClasses()
      )
    },
  }

}

export default connect(mapStateToProps, mapDispatchToProps)(Classes);