import React from "react";
import { Table, Typography, Divider, Modal, Button, Select } from "antd";
import { useLocation } from "react-router-dom";
import { useState } from "react";
import { DeleteOutlined } from "@ant-design/icons";


const allSubjects = [
  {
    id: '1',
    name: 'Math',
  },
  {
    id: '2',
    name: 'Physics',
  },
  {
    id: '3',
    name: 'English',
  },
];

export default function ClassDetails() {

    const location = useLocation();
    const [subjects, setSubjects] = useState(location.state.subjects);
    const [newSubject, setNewSubject] = useState('');
    const [addAbleSubjects, setAddAbleSubjects] = useState(allSubjects.filter(a => subjects.every(b => b.id !== a.id)));
    const [isModalVisible, setIsModalVisible] = useState(false);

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
            style={{paddingLeft:'10px'}} 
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

    return(
        <div>
            <Typography style={{fontSize:'40px'}}>{location.state.name}</Typography>
            <Divider />
            <Table
                rowKey="id"
                dataSource={subjects}
                columns={columns} 
                pagination={false}
            />

            <div style={{height: '100px'}}></div>
              <Button style={{position: 'absolute', right: '60px'}} disabled={addAbleSubjects.length === 0} type="primary" onClick={showModal}>
                  Add New Subject
              </Button>
            <div style={{height: '100px'}}></div>

            <Modal title="Select Subject" visible={isModalVisible} onOk={handleOk} onCancel={handleCancel}>
                <Select value={newSubject} style={{ width: 400 }} onChange={handleChange}>
                  {addAbleSubjects.map(sub => {
                    return(
                      <Option key={sub.id} value={sub.name}>{sub.name}</Option>
                    );
                  })}
                </Select>
            </Modal>
        </div>
    );
}