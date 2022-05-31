import { Button, PageHeader, Table } from "antd";
import React, { useEffect } from "react";
import { connect } from "react-redux";
import { useNavigate } from "react-router-dom";
import * as busActions from '../../redux/buses/actions';

const columns = [
    {
        title: 'Bus Name',
        dataIndex: 'name',
        key: 'busName',
        //   sorter: (a, b) => a.name.length - b.name.length,
        //   sortDirections: ['ascend', 'descend', 'ascend'] //To prevent going to default
    },
    {
        title: 'Supervisor Phone Number',
        dataIndex: 'supervisor_num',
        key: 'phoneNumber',
        width: '30%'
    }
];


function Buses(props) {
    const navigate = useNavigate();

    useEffect(() => {
        props.getBuses();
    }, []);

    const buses = props.buses;

    const toDetails = (record) => {
        navigate('/buses/' + record.id, {state: record});
    }

    return (
        <div>
            <PageHeader title='Buses' />
            <Table
                columns={columns}
                dataSource={buses ?? []}
                rowKey="id"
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
                onClick={() => navigate('/bus/create')}
            >
                Add New Bus
            </Button>

            <div style={{ height: '180px' }}></div>
        </div>
    );
}

const mapStateToProps = state => {
    return {
        buses: state.busesReducer.buses,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        getBuses: () => {
            dispatch(
                busActions.getBuses()
            )
        },
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(Buses);