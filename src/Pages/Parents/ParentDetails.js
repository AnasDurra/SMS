import React, { useEffect, useState } from "react";
import { Descriptions, Typography, Alert, Table } from "antd";
import { connect } from "react-redux";
import * as parentsActions from './../../redux/parents/actions';
import * as studentsActions from './../../redux/Students/actions';
import { useLocation, useNavigate } from "react-router-dom";
import { EditOutlined } from "@ant-design/icons";
import AlertFeedback from "../../Components/AlertFeedback";

function ParentDetails (props) {

    const location = useLocation();
    const navigate = useNavigate();
    const currentParent = props.parents.find(p => p.id === location.state.id);
    
    // const [changedName, setChangedName] =  useState('');
    // const [changedAdress, setChangedAdress] =  useState('');
    // const [changedNumber, setChangedNumber] =  useState('');

    const [nameError, setNameError] = useState(false);
    const [addressError, setAddressError] = useState(false);
    const [phoneError, setPhoneError] = useState(false);

    useEffect(() => {
        props.getStudents();
    }, []);

    let students = [];
    if(props.students) {
        students = props.students;
    }
    let studentsIds = [];
    if(props.students) {
        studentsIds = currentParent.parent.students.map(
            s => students.find(s1 => s1.id === s.user_id)
            );
    }
    
    
    const columns = [
        {
          title: 'Name',
          dataIndex: 'name',
          key: 'parentName', 
          sorter: (a, b) => a.name.length - b.name.length,
          sortDirections: ['ascend', 'descend', 'ascend'], //To prevent going to default
        },
      ];

    const changeName = (name) => {
        const pattern = /^[a-zA-Z\s]+$/;
        if(pattern.test(name)) {
            // setChangedName(name);
            props.updateParent({
                id: currentParent.id,
                name: name,
            })
            setNameError(false);
        }
        else {
            setNameError(true);
        }
    }
    // const submitName = () => {
    //     props.updateParent({
    //         id: currentParent.id,
    //         name: changedName,
    //     })
    // }
    const changeAddress = (address) => {
        const pattern = /^[a-zA-Z\s]+$/;
        if(pattern.test(address)) {
            // setChangedAdress(address);
            props.updateParent({
                id: currentParent.id,
                address: address,
            })
            setAddressError(false);
        } 
        else {
            setAddressError(true);
        }
    }
    const changeNumber = (number) => {
        const pattern = /^[0-9]+$/;
        if(pattern.test(number)) {
            // setChangedNumber(number);
            props.updateParent({
                id: currentParent.id,
                phone_num: number,
            })
            setPhoneError(false);
        }
        else {
            setPhoneError(true);
        }
        
    }

    const toDetails = (record) => {
        navigate('/students/' + record.id, {state: record});
    }

    return (
        (students.length !== 0 ?
            <div>
                <Descriptions title="Parent Info : " layout="vertical" bordered>
                        <Descriptions.Item span={3} label="Name">
                            <Typography.Text
                                editable={{
                                    onChange: changeName,
                                    // onEnd: submitName,
                                    tooltip: 'click to edit name',
                                    icon: <EditOutlined />
                                }} 
                            >
                                {currentParent.name}
                            </Typography.Text>
                            {nameError ? <AlertFeedback
                                message="name should only contain letters"  
                                /> : null}
                        </Descriptions.Item>
                        <Descriptions.Item span={3} label="Address">
                            <Typography.Text
                                editable={{
                                    onChange: changeAddress,
                                    // onEnd: submitAddress,
                                    tooltip: 'click to edit address',
                                    icon: <EditOutlined />
                                }}
                            >
                                {currentParent.address}
                            </Typography.Text>
                            {addressError ? <AlertFeedback
                                message="address should only contain letters"  
                                /> : null}
                        </Descriptions.Item>
                        <Descriptions.Item span={3} label="Phone Number">
                            <Typography.Text
                                editable={{
                                    onChange: changeNumber,
                                    // onEnd: submitNumber,
                                    tooltip: 'click to edit phone number',
                                    icon: <EditOutlined />
                                }}
                            >
                                {currentParent.phone_num}
                            </Typography.Text>
                            {phoneError ? <AlertFeedback
                                message="phone should only contain digits"  
                                /> : null}
                        </Descriptions.Item>
                        <Descriptions.Item span={3} label="Children">
                            <Table 
                                rowKey="id"
                                style={{width: '50%',}}
                                columns={columns} 
                                dataSource={studentsIds} 
                                pagination={false}
                                onRow={(record) => {
                                    return {
                                        onClick: event => toDetails(record)
                                    }
                                }}
                            />
                        </Descriptions.Item>
                </Descriptions>
        </div>
        : null)
    );
}

const mapStateToProps = state => {
    return {
      parents: state.parentsReducer.parents,
      students: state.studentsReducer.students,
    }
  }
  
  const mapDispatchToProps = dispatch => {
    return {
      getParents: () => {
        dispatch(
          parentsActions.getParents()
        )
      },
      updateParent: (payload) => {
          dispatch(
              parentsActions.updateParent(payload),
          )
      },
      getStudents: () => {
          dispatch(
              studentsActions.getStudents()
          )
      }
    }
  }

export default connect(mapStateToProps, mapDispatchToProps)(ParentDetails);