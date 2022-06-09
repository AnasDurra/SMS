import { Descriptions, PageHeader } from "antd";
import React, { useEffect } from "react";
import { connect } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import * as complainsActions from '../../redux/complains/actions';


function ComplainDetails(props) {
    const location = useLocation();
    const navigate = useNavigate();

    const complain = location.state;

    useEffect(() => {
        if (location.state.seen == 0) {
            props.complainSeen({
                id: complain.id
            });
        }
    }, [])

    return (
        <div>
            <PageHeader title="Complain" onBack={() => navigate(-1)} />
            <Descriptions layout="vertical" bordered>
                <Descriptions.Item span={3} label="Title">{complain.title}</Descriptions.Item>
                <Descriptions.Item span={3} label="Date">{complain.date}</Descriptions.Item>
                <Descriptions.Item span={3} label="Content">{complain.content}</Descriptions.Item>
                <Descriptions.Item span={3} label="Parent Name">{complain.content}</Descriptions.Item>
            </Descriptions>
        </div>
    );
}

const mapStateToProps = state => {
    return {
        complains: state.complainsReducer.complains,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        complainSeen: (payload) => {
            dispatch(
                complainsActions.complainSeen(payload)
            )
        },
    }

}

export default connect(mapStateToProps, mapDispatchToProps)(ComplainDetails);