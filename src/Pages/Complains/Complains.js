import { PageHeader, Table, Typography } from "antd";
import React, { useEffect } from "react";
import { connect } from "react-redux";
import { useNavigate } from "react-router-dom";
import * as complainsActions from '../../redux/complains/actions';
import * as parentsActions from '../../redux/parents/actions';
import * as adminActions from '../../redux/admins/actions';
import Spinner from "../../Components/Spinner";

function Complains(props) {
    const navigate = useNavigate();
    const user = props.user;

    useEffect(() => {
        props.getComplains();
        props.getParents();
        props.getAdmins();
    }, []);

    const complains = props.complains;
    const parents = props.parents;
    const admins = props.admins;

    console.log(complains);

    let columns = [];
    if (parents) {
        columns = [
            {
                title: 'Title',
                dataIndex: 'title',
                key: 'title',
                filters: [
                    {
                        text: 'Seen',
                        value: '1',
                    },
                    {
                        text: 'UnSeen',
                        value: '0',
                    },
                ],
                onFilter: (value, record) => record.seen == value,
            },
            {
                title: 'Date',
                dataIndex: 'date',
                key: 'date'
            },
            {
                title: 'Parent',
                dataIndex: 'parent_id',
                key: 'parent',
                render: (id) => {
                    let parent = parents.find(p => p.id === id);
                    return (
                        <Typography>
                            {parent ? parent.name : null}
                        </Typography>
                    );
                }
            }
        ];
    }

    if (user.data.role === 0 && admins) {
        columns = [
            {
                title: 'Title',
                dataIndex: 'title',
                key: 'title',
                filters: [
                    {
                        text: 'Seen',
                        value: '1',
                    },
                    {
                        text: 'UnSeen',
                        value: '0',
                    },
                ],
                onFilter: (value, record) => record.seen == value,
            },
            {
                title: 'Date',
                dataIndex: 'date',
                key: 'date'
            },
            {
                title: 'Parent',
                dataIndex: 'parent_id',
                key: 'parent',
                render: (id) => {

                    let parent = parents.find(p => p.id === id);
                    return (
                        <Typography>
                            {parent ? parent.name : null}
                        </Typography>
                    );
                }
            },
            {
                title: 'Handled By',
                dataIndex: 'admin_id',
                key: 'admin',
                render: (id) => {
                    let admin = admins.find(a => a.id === id);
                    return (
                        <Typography>
                            {admin ? admin.name : 'Not Handled'}
                        </Typography>
                    );
                }
            }
        ];
    }


    const toDetails = (record) => {
        navigate('/complains/' + record.id, { state: record });
    }

    return (
        (!props.loading ?
            <div>
                <PageHeader title="Complains" />
                <Table
                    dataSource={complains ?? []}
                    columns={columns}
                    rowKey="id"
                    onRow={(record, rowIndex) => {
                        return {
                            onClick: event => toDetails(record)
                        };
                    }}
                />
            </div>
            : <Spinner />)
    );
}

const mapStateToProps = state => {
    return {
        complains: state.complainsReducer.complains,
        parents: state.parentsReducer.parents,
        user: state.userReducer.user,
        admins: state.adminsReducer.admins,
        loading: state.complainsReducer.loading
    }
}

const mapDispatchToProps = dispatch => {
    return {
        getComplains: () => {
            dispatch(
                complainsActions.getComplains()
            )
        },
        getParents: () => {
            dispatch(
                parentsActions.getParents()
            )
        },
        getAdmins: () => {
            dispatch(
                adminActions.getAdmins()
            )
        },
    }

}

export default connect(mapStateToProps, mapDispatchToProps)(Complains);