import React from "react";
import { Table, Typography, Divider, Modal, Button, Select, Space, Input, PageHeader } from "antd";
import { useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { DeleteOutlined, EditOutlined, SearchOutlined } from "@ant-design/icons";
import DeleteConfirm from "../../Components/DeleteConfirm";
import * as subjectActions from '../../redux/subjects/actions';
import * as classActions from './../../redux/classes/actions';
import { connect } from "react-redux";

function ClassDetails(props) {

  const navigate = useNavigate();
  const location = useLocation();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [subjectsIds, setSubjectsIds] = useState([]);
  const [warning, setWarning] = useState('');

  useEffect(() => {
    props.getSubjects();
    props.getClasses();
  }, []);

  let allSubjects = [];
  if (props.subjects) {
    allSubjects = props.subjects;
  }

  const classes = props.classes;
  let currentClass = null;
  currentClass = classes.find(c => c.id == location.state.id);

  const changeName = (name) => {
    if (name == currentClass.name) {
      console.log(name);
    } else {
      props.updateClassName({ id: location.state.id, name: name });
    }
  };

  const columns = [
    {
      title: 'Subject Name',
      dataIndex: 'name',
      key: 'subjectName',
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
        return record.name.toLowerCase().includes(value.toLowerCase());
      }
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
    props.deleteClassSubject({
      class_id: currentClass.id,
      subject_ids: [record.id]
    })
  }

  const showModal = () => {
    setIsModalVisible(true);
  };

  const handleOk = () => {
    if (subjectsIds.length !== 0) {
      props.addSubjectsToClass({
        class_id: currentClass.id,
        subject_ids: subjectsIds
      })
      setIsModalVisible(false);
      setWarning('');
      setSubjectsIds([]);
    }
    else {
      setWarning('error');
    }
  };

  const handleCancel = () => {
    setWarning('');
    setIsModalVisible(false);
  };

  const { Option } = Select;

  function selectId(value) {
    setSubjectsIds(subjectsIds.concat(value));
  }

  function deSelectId(value) {
    setSubjectsIds(subjectsIds.filter(s => s !== value));
  }

  const deleteClassHandler = () => {
    props.deleteClass({ id: location.state.id });
    navigate('/classes');
  }

  let addAbleSubjects = [];
  if (currentClass) {
    addAbleSubjects = allSubjects.filter(a => currentClass.subjects.every(b => b.id !== a.id));
  }


  // const expandedRowRender = () => {
  //   const columns = [
  //     { title: 'Subfield', dataIndex: 'name', key: 'subfieldName' },
  //   ];
  //   return <Table columns={columns} dataSource={currentClass.subjects.subfields} pagination={false} />;
  // };

  const subColumns = [
    { dataIndex: 'name', key: 'subfieldName' },
  ];
  return (
    (currentClass ?
      <div>
        <PageHeader
          onBack={() => navigate(-1)}
          title={
            <Typography.Title
              editable={{
                onChange: changeName,
                tooltip: 'click to edit class name',
                icon: <EditOutlined style={{ fontSize: '15px' }} />
              }}
              style={{ fontSize: '18px', marginTop: '10px' }}
            >
              {currentClass.name}
            </Typography.Title>
          } />

        {/* <Divider /> */}
        <Table
          rowKey="id"
          dataSource={currentClass.subjects}
          columns={columns}
          pagination={false}
        // expandable={{
        //   expandedRowRender: record => (<Table rowKey="id" size="middle" columns={subColumns} dataSource={record.subfields} pagination={false}/>),
        //   // expandedRowRender: record => (record.subfields.map(s => <div key={s.id} style={{marginLeft: '80px'}}>{s.name}</div>)),
        //   rowExpandable: record => record.subfields.length !== 0,
        //   }
        // }
        />

        <div style={{ height: '100px' }}></div>
        <Button
          style={{ position: 'absolute', right: '180px' }}
          type="primary"
          onClick={showModal}
          disabled={addAbleSubjects.length === 0}
        >
          Add New Subject
        </Button>
        {/* <Popconfirm onConfirm={deleteClassHandler} placement="bottomRight" title="Are You Sure You Want To Delete?"> */}
        <DeleteConfirm confirm={deleteClassHandler}>
          <Button style={{ position: 'absolute', right: '60px', background: '#ff4c4c', borderColor: '#ff4c4c' }} type="primary">
            Delete Class
          </Button>
        </DeleteConfirm>
        {/* </Popconfirm> */}
        <div style={{ height: '100px' }}></div>

        <Modal title="Select Subject" visible={isModalVisible} onOk={handleOk} onCancel={handleCancel}>
          <Select
            showArrow
            status={warning}
            placeholder='Select Subject'
            mode="multiple"
            allowClear
            style={{ width: 400 }}
            onSelect={selectId}
            onDeselect={deSelectId}
          >
            {addAbleSubjects.map(sub => {
              return (
                <Option key={sub.id} value={sub.id}>{sub.name}</Option>
              );
            })}
          </Select>
        </Modal>
      </div> : null)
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
    },
    addSubjectsToClass: (payload) => {
      dispatch(
        classActions.addSubjectsToClass(payload)
      )
    },
    deleteClassSubject: (payload) => {
      dispatch(
        classActions.deleteClassSubject(payload)
      )
    },
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(ClassDetails);