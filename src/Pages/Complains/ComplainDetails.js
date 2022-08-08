import { Button, Descriptions, PageHeader, Table } from "antd";
import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import * as complainsActions from '../../redux/complains/actions';
import * as studentActions from '../../redux/Students/actions';

const columns = [
    {
        title: 'Name',
        dataIndex: 'name', //which attribute to show from the object
        key: 'studentName', //column id
        sorter: (a, b) => a.name.length - b.name.length,
        sortDirections: ['ascend', 'descend', 'ascend'], //To prevent going to default
    },
];

function ComplainDetails(props) {
    const location = useLocation();
    const navigate = useNavigate();
    const [seen, setSeen] = useState(location.state.seen);

    const complain = location.state;

    useEffect(() => {
        props.getStudents();
    }, []);

    let childs = [];
    if (props.students.length != 0) {
        props.students.map(s => {
            if (s.parent.user_id === complain.parent_id)
                childs = childs.concat(s);
        })
    }

    const toDetails = (record) => {
        navigate('/students/' + record.id, { state: record });
    }

    return (
        <div>
            <PageHeader title="Complain" onBack={() => navigate(-1)} />
            <Descriptions layout="vertical" bordered>
                <Descriptions.Item span={3} label="Title">{complain.title}</Descriptions.Item>
                <Descriptions.Item span={3} label="Date">{complain.date}</Descriptions.Item>
                <Descriptions.Item span={3} label="Content">{complain.content}</Descriptions.Item>
                <Descriptions.Item span={3} label="Parent Name">{complain.parent.user.name}</Descriptions.Item>
                <Descriptions.Item span={3} label="Childrens">
                    <Table
                        showHeader={false}
                        pagination={false}
                        rowKey='id'
                        columns={columns}
                        dataSource={childs ?? []}
                        onRow={(record, rowIndex) => {
                            return {
                                onClick: event => toDetails(record)
                            };
                        }}
                    />
                </Descriptions.Item>
            </Descriptions>
            <div style={{ height: '40px' }}></div>
            {seen == 0 ?
                <Button
                    style={{ position: 'absolute', right: '150px' }}
                    type="primary"
                    onClick={() => {
                        if (location.state.seen == 0) {
                            props.complainSeen({
                                id: complain.id
                            });
                            setSeen(1);
                        }
                    }}
                >
                    Handled
                </Button>
                : null}
            <div style={{ height: '50px' }}></div>
        </div>
    );
}

const mapStateToProps = state => {
    return {
        complains: state.complainsReducer.complains,
        students: state.studentsReducer.students,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        complainSeen: (payload) => {
            dispatch(
                complainsActions.complainSeen(payload)
            )
        },
        getStudents: () => {
            dispatch(
                studentActions.getStudents()
            )
        }
    }

}

export default connect(mapStateToProps, mapDispatchToProps)(ComplainDetails);