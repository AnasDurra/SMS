import { React, useState, useEffect } from "react";
import { connect } from "react-redux";
import * as actions from '../../redux/classes/actions';

import { Table, Button } from "antd";
import { useNavigate } from "react-router-dom";
import NewClassModal from "./NewClassModal";
import PageLabel from "../../Components/PageLabel";

const columns = [
  {
    title: 'Class Name',
    dataIndex: 'name', //which attribute to show from the object
    key: 'className', //column id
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
  }, []);

  const navigate = useNavigate();
  const [isModalVisible, setIsModalVisible] = useState(false);

  const toDetails = (record) => {
    navigate('/classes/' + record.id, { state: record });
  }

  const onCreate = (values) => {
    console.log('Recieved Vales: ', values.name);
    props.addClass({name: values.name, subjects_id: []});
    setIsModalVisible(false);
    console.log(props.classes.data);
  }

  const classes = props.classes
  return (
    <div>
      {/* <Typography style={{ fontSize: '40px' }}>All Classes</Typography>
      <Divider /> */}
      <PageLabel name='All Classes' />
      <Table
        rowKey='id'
        dataSource={classes ?? []}
        columns={columns}
        pagination={{
          defaultPageSize: 4,
        }}
        onRow={(record, rowIndex) => {
          return {
            onClick: event => toDetails(record)
          };
        }}
      />
      <div style={{ height: '60px' }}></div>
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
  }
}

const mapDispatchToProps = dispatch => {
  return {
    getClasses: () => {
      dispatch(
        actions.getClasses()
      )
    },
    deleteClass: (payload) => {
      dispatch(
        actions.deleteClass(payload)
      )
    },
    addClass: (payload) => {
      dispatch(
        actions.addClass(payload)
      )
    }
  }

}

export default connect(mapStateToProps, mapDispatchToProps)(Classes);