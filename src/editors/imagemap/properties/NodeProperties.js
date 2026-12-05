import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Form, Collapse, List, Divider } from 'antd';

import PropertyDefinition from './PropertyDefinition';
import Scrollbar from '../../../components/common/Scrollbar';
import { Flex } from '../../../components/flex';

let isUpdatingFromTextSelection = false;
class NodeProperties extends Component {
	static propTypes = {
		canvasRef: PropTypes.any,
		selectedItem: PropTypes.object,
		textSelectionState: PropTypes.object,
	};

	UNSAFE_componentWillReceiveProps(nextProps) {
		if (
			this.props.selectedItem &&
			nextProps.selectedItem &&
			this.props.selectedItem.id !== nextProps.selectedItem.id
		) {
			nextProps.form.resetFields();
			return;
		}

		if (nextProps.textSelectionState !== this.props.textSelectionState) {
			const state = nextProps.textSelectionState;
			const data = nextProps.selectedItem || {};

			isUpdatingFromTextSelection = true;

			nextProps.form.setFieldsValue({
				fontWeight: state
					? state.fontWeight === true
					: data.fontWeight === 'bold',

				fontStyle: state
					? state.fontStyle === true
					: data.fontStyle === 'italic',

				underline: state
					? state.underline === true
					: !!data.underline,

				linethrough: state
					? state.linethrough === true
					: !!data.linethrough,
			});

			isUpdatingFromTextSelection = false;
		}
	}

	render() {
		const { canvasRef, selectedItem, form, textSelectionState } = this.props;
		const showArrow = false;
		return (
			
				<Form>
						{selectedItem && PropertyDefinition[selectedItem.type] ? (
							Object.keys(PropertyDefinition[selectedItem.type]).map(key => {
								return (
									<>
									<Flex flexDirection='column' style={{padding:'10px'}}>
								<h4>{PropertyDefinition[selectedItem.type][key].title}
										</h4>
									
										{PropertyDefinition[selectedItem.type][key].component.render(
											canvasRef,
											form,
											selectedItem,
											textSelectionState
										)}
									
									</Flex>
									{PropertyDefinition[selectedItem.type][key].title !== "Shadow" && (
										<Divider className='divider-class'/>
									)}
									</>
									
								);
							})
						) : (
							<Flex
								justifyContent="center"
								alignItems="center"
								style={{
									width: '100%',
									height: '100%',
									color: 'rgba(0, 0, 0, 0.45)',
									fontSie: 16,
									padding: 16,
								}}
							>
								<List />
							</Flex>
						)}
				</Form>
			
		);
	}
}

export default Form.create({
	onValuesChange: (props, changedValues, allValues) => {
		if (isUpdatingFromTextSelection) {
			return;
		}

		const { onChange, selectedItem } = props;
		onChange(selectedItem, changedValues, allValues);
	},
})(NodeProperties);
