import { ArrowUpOutlined, CarOutlined, PartitionOutlined, SolutionOutlined, TeamOutlined } from "@ant-design/icons";
import { Card, Col, Divider, PageHeader, Progress, Row, Statistic } from "antd";
import { React, useState, useEffect } from "react";
import { connect } from "react-redux";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie } from 'recharts';
import * as dashboardActions from '../../redux/dashboard/actions';

function Dashboard(props) {

    useEffect(() => {
        props.getSta();
    }, []);

    console.log(props.statistics);

    let yearsData = [];
    let studentsData = [];

    if (props.statistics) {
        props.statistics.students_count_year.map(s => {
            yearsData = yearsData.concat({year: (s.year) + '-' + (s.year+1), count: s.count});
        })
    }

    console.log(yearsData);

    console.log(yearsData);
    console.log(studentsData);


    return (
        (props.statistics && yearsData.length != 0 ?
            <div>
                <PageHeader title="Dashboard" />
                <Divider />
                <Row gutter={16}>
                    <Col span={12}>
                        <Card>
                            <Statistic
                                title="Classrooms"
                                prefix={<PartitionOutlined style={{ marginRight: '5px' }} />}
                                value={props.statistics.classrooms_count_current_year}
                                // precision={2}
                                valueStyle={{ color: '#3f8600' }}
                            // prefix={<ArrowUpOutlined />}
                            // suffix="classrooms"
                            />
                        </Card>
                    </Col>

                    <Col span={12}>
                        <Card>
                            <Statistic
                                title="Teachers"
                                prefix={<SolutionOutlined style={{ marginRight: '5px' }} />}
                                value={props.statistics.teachers_count_current_year}
                                // precision={2}
                                valueStyle={{ color: '#3f8600' }}
                            // prefix={<ArrowUpOutlined />}
                            // suffix="classrooms"
                            />
                        </Card>
                    </Col>
                    <Col span={24}>
                        <div style={{ margin: '20px' }}></div>
                    </Col>
                    <Col span={12}>
                        <Card>
                            <Statistic
                                title="Occupied Students"
                                prefix={<TeamOutlined style={{ marginRight: '5px' }} />}
                                value={props.statistics.full_to_empty.occupied_seats}
                                suffix={'/ ' + props.statistics.full_to_empty.full_capacity}
                                // precision={2}
                                valueStyle={{ color: '#3f8600' }}
                            // prefix={<ArrowUpOutlined />}
                            // suffix="classrooms"
                            />
                        </Card>
                    </Col>

                    <Col span={12}>
                        <Card>
                            <Statistic
                                title="Busses Count"
                                prefix={<CarOutlined style={{ marginRight: '5px' }} />}
                                value={props.statistics.buses_count}
                                valueStyle={{ color: '#3f8600' }}
                            />
                        </Card>
                    </Col>


                    <Col span={25}>
                        {/* <ResponsiveContainer width="100%" height="100%"> */}
                        <Col>
                            <PageHeader style={{ fontSize: '50px' }} title="Students Count : " />
                        </Col>
                        <BarChart
                            width={1200}
                            height={400}
                            data={yearsData}
                            margin={{
                                top: 25,
                                right: 30,
                                left: 20,
                                bottom: 25,
                            }}
                            barSize={20}
                        >
                            <XAxis dataKey="year" scale="point" padding={{ left: 10, right: 10 }} />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <CartesianGrid strokeDasharray="3 3" />
                            <Bar dataKey="count" fill="#8884d8" background={{ fill: '#eee' }} />
                        </BarChart>
                        {/* </ResponsiveContainer> */}
                    </Col>

                </Row>
            </div>
            : null)
    );
}

const mapStateToProps = state => {
    return {
        statistics: state.dashboardReducer.statistics,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        getSta: () => {
            dispatch(
                dashboardActions.getSta()
            )
        },
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(Dashboard);