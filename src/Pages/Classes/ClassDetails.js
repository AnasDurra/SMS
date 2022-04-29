import React from "react";
import { Table, Typography, Divider, Modal, Button, Select } from "antd";
import { useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { DeleteOutlined, EditOutlined, HighlightOutlined } from "@ant-design/icons";
import * as subjectActions from '../../redux/subjects/actions';
import * as classActions from './../../redux/classes/actions';
import {connect} from "react-redux";

function ClassDetails(props) {

  useEffect(() => {
    props.getSubjects();
    props.getClasses();
  }, []);

  const navigate = useNavigate();

  let allSubjects = [];
  if(props.subjects.data) {
    allSubjects = props.subjects;
  }

  const location = useLocation();
  const [subjects, setSubjects] = useState(location.state.subjects); //class subjects
  const [newSubject, setNewSubject] = useState('');
  const [addAbleSubjects, setAddAbleSubjects] = useState(allSubjects.filter(a => subjects.every(b => b.id !== a.id)));
  const [isModalVisible, setIsModalVisible] = useState(false);

  const changeName = (name) => {
      props.updateClassName({id: location.state.id, name: name});
  };

  const classes = props.classes;
  let currentClass = null;
  console.log(classes);

  if(classes) {
    currentClass =  classes.map(c => (c.id == location.state.id));
  }


  const columns = [
    {
      title: 'Subject Name',
      dataIndex: 'name',
      key: 'subjectName',
    },
    {
      title: 'Delete',
      key: 'subjectDelete',
      width: '40px',
      render: (record) => (
        <DeleteOutlined
          style={{ paddingLeft: '10px' }}
          onClick={() => deleteSubject(record)} />
      )
    }
  ];

  const deleteSubject = (record) => {
    setSubjects(subjects.filter(s => s.id != record.id));
    setAddAbleSubjects([...addAbleSubjects, record]);
  }

  const showModal = () => {
    setIsModalVisible(true);
  };

  const handleOk = () => {
    setIsModalVisible(false);

    const obj1 = allSubjects.filter(a => a.name === newSubject);
    const obj = obj1[0];
    setSubjects([...subjects, obj]);
    setAddAbleSubjects(addAbleSubjects.filter(a => a.id !== obj.id));
    setNewSubject('');
  };

  const handleCancel = () => {
    setIsModalVisible(false);
  };

  const { Option } = Select;

  function handleChange(value) {
    console.log(`selected ${value}`);
    setNewSubject(value);
  }

  const deleteClassHandler = () => {
    console.log('deleted');
    props.deleteClass({id: location.state.id});
    navigate('/classes');
  }

  return (
    <div>
      <Typography.Title 
        editable={{
          onChange: changeName,
          // onEnd: () => changeName(editableStr),
          tooltip: 'click to edit class name',
          icon: <EditOutlined style={{fontSize: '25px'}}/>
        }} 
        style={{ fontSize: '40px' }}
      >
        {location.state.name}
      </Typography.Title>
      <Divider />
      <Table
        rowKey="id"
        dataSource={subjects}
        columns={columns}
        pagination={false}
      />

      <div style={{ height: '100px' }}></div>
      <Button style={{ position: 'absolute', right: '150px' }} disabled={addAbleSubjects.length === 0} type="primary" onClick={showModal}>
        Add New Subject
      </Button>
      <Button style={{ position: 'absolute', right: '60px', background: '#ff4c4c', borderColor:'#ff4c4c' }} type="primary" onClick={deleteClassHandler}>
        Delete
      </Button>
      <div style={{ height: '100px' }}></div>

      <Modal title="Select Subject" visible={isModalVisible} onOk={handleOk} onCancel={handleCancel}>
        <Select value={newSubject} style={{ width: 400 }} onChange={handleChange}>
          {addAbleSubjects.map(sub => {
            return (
              <Option key={sub.id} value={sub.name}>{sub.name}</Option>
            );
          })}
        </Select>
      </Modal>
    </div>
  );
}

const mapStateToProps = state => {
  return {
    subjects: state.subjectsReducer.subjects,
    classes: state.classesReducer.classes,
  }
}

const mapDispatchToProps = dispatch => {
  return {
    getSubjects: () => {
      dispatch(
        subjectActions.getSubjects()
      )
    },
    deleteClass: (payload) => {
      dispatch(
        classActions.deleteClass(payload)
      )
    },
    updateClassName: (payload) => {
      dispatch(
        classActions.updateClassName(payload)
      )
    },
    getClasses: () => {
      dispatch(
        classActions.getClasses()
      )
    }

  }

}

export default connect(mapStateToProps, mapDispatchToProps)(ClassDetails);