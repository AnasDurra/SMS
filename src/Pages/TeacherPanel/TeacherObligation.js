import React, {useEffect} from "react";
import { Button, Space, Card, List, Row, Col, Empty, Typography } from 'antd';
import { useNavigate, useLocation } from "react-router-dom";
import { connect } from "react-redux";
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';
import Spinner from "./../../Components/Spinner";
import * as obligationActions from '../../redux/obligations/actions';
import * as marksActions from '../../redux/teacherMarks/actions';

function TeacherOligation(props) {

    const navigate = useNavigate();
    const location = useLocation();
    
    const obligations = props.obligations;
    const types = props.types;
    
    useEffect(() => {
        const user = props.user;
        props.getObligations({
            teacher_id: user.data.id,
        });
        props.getTypes();
    }, []);

    const toEdit = (record) => {
        navigate('/teacher/marks/edit', { state: record });
        console.log(record);
    }

    console.log(obligations);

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
                            renderItem={(item) => (
                                <List.Item>
                                    <div style={{display:'flex', justifyContent:'space-between'}}>
                                    <Card 
                                    style={{minWidth: 200}}
                                    actions={[
                                        <EditOutlined key="edit" onClick={e => toEdit(item)}/>,
                                        //<DeleteOutlined key="ellipsis" onClick={e => deleteAssignment(item.id)} />,
                                    ]}
                                    hoverable
                                    title={
                                    <Row>
                                        <Typography>
                                            {item.student.name}
                                        </Typography>
                                    </Row>
                                    }>
                                        Subject : {item.subject.name} <br />
                                        Type : {item.type.name} <br />
                                        Reason : {item.body}
                                    </Card>
                                    </div>
                                </List.Item>
                            )}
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
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(TeacherOligation);
