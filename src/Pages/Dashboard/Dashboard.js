import { ArrowUpOutlined } from "@ant-design/icons";
import { Card, Col, Row, Statistic } from "antd";
import { React, useState, useEffect } from "react";
import { connect } from "react-redux";
import * as dashboardActions from '../../redux/dashboard/actions';

function Dashboard(props) {

    useEffect(() => {
        props.getSta();
    }, []);

    // console.log(props.statistics.students_count_year);

    let yearsData = [];
    let studentsData = [];

    if(props.statistics) {
        props.statistics.students_count_year.map(s => {
            yearsData = yearsData.concat(s.year);
            studentsData = studentsData.concat(s.count);
        })
    }

    console.log(yearsData);
    console.log(studentsData);


    return (
        (props.statistics ?
            <div>
                <Row gutter={16}>
                    <Col span={12}>
                        <Card>
                            <Statistic
                                title="Classrooms"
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
                                value={props.statistics.teachers_count_current_year}
                                // precision={2}
                                valueStyle={{ color: '#3f8600' }}
                            // prefix={<ArrowUpOutlined />}
                            // suffix="classrooms"
                            />
                        </Card>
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