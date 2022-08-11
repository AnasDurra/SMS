import React, {useEffect , useState} from "react";
import { Button, Space, Card, List, Row, Col, Empty, Typography, notification } from 'antd';
import { useNavigate, useLocation } from "react-router-dom";
import { connect } from "react-redux";
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';
import Spinner from "./../../Components/Spinner";
import * as obligationActions from '../../redux/obligations/actions';
import * as marksActions from '../../redux/teacherMarks/actions';
import EditMarkModal from './EditMarkModal';

function TeacherOligation(props) {

    const navigate = useNavigate();
    const location = useLocation();
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [recordToUpdate, setRecordToUpdate] = useState(null);
    
    const obligations = props.obligations;
    const types = props.types;

    // let currentObjection = null;
    // if (props.obligations.length) {
    //     currentObjection = props.obligations.find(o => o.id === location.state);
    // }
    
    useEffect(() => {
        const user = props.user;
        props.getObligations({
            teacher_id: user.data.id,
        });
        props.getTypes();
    }, []); 

    const toEdit = (values) => {
        if (values.value < 0 || values.value > 100) {
            notification.error({
                message: 'Invalid Input',
                description: 'Please Check The Mark Value, It Must Be Between 0 and 100',
                placement: "bottomRight"
            })
        }
        else {
            props.editMark(values);
            setIsModalVisible(false);
        }
    }

    return ( 
        (obligations.length !==0 ?
            <div>
                <Row>
                    <Col>
                        <List
                            grid={{
                                gutter: 16,
                            }}
                            dataSource={obligations ?? []}
                            renderItem={(item) => {
                                console.log(item);
                                return <List.Item>
                                    <div style={{display:'flex', justifyContent:'space-between'}}>
                                    <Card 
                                    style={{minWidth: 200}}
                                    actions={[
                                        <EditOutlined key="edit"
                                        onClick={() => {
                                            setRecordToUpdate(item);
                                            setIsModalVisible(true);
                                        }}/>,
                                        //<DeleteOutlined key="ellipsis" onClick={e => deleteAssignment(item.id)} />,
                                    ]}
                                    hoverable
                                    title={item.student.name}>
                                        Subject : {item.subject.name} <br />
                                        Type : {item.type.name} <br />
                                        Reason : {item.body}
                                    </Card>
                                    </div>
                                </List.Item>
                            }}
                        />
                        <EditMarkModal
                            visible={isModalVisible}
                            onEdit={toEdit}
                            onCancel={() => {
                                setRecordToUpdate(null);
                                setIsModalVisible(false)
                            }}
                            record={recordToUpdate}
                        />
                    </Col>
                </Row>
                <div style={{height: '400px'}}></div>
            </div>
            :<Empty
                image={Empty.PRESENTED_IMAGE_SIMPLE} 
                imageStyle={{
                    height: 60,
                }}
                >
        </Empty>)
        );
}

const mapStateToProps = state => {
    return {
        obligations: state.obligationsReducer.obligations,
        user: state.userReducer.user,
        types: state.teacherMarksReducer.types,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        getObligations: (payload) => {
            dispatch(
                obligationActions.getObligations(payload)
            )
        },
        getTypes: () => {
            dispatch(
                marksActions.getTypes()
            )
        },
        editMark: (payload) => {
            dispatch(
                marksActions.editMarks(payload)
            )
        }
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(TeacherOligation);
