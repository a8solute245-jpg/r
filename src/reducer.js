import { createEmptyField } from './utils';
import { ACTION_TYPE } from './actions';
import { STATUS, PLAYER } from './constants';

const createInitialState = () => ({
	status: STATUS.TURN,
	currentPlayer: PLAYER.CROSS,
	field: createEmptyField(),
});

export const reducer = (state = createInitialState(), { type, payload }) => {
	switch (type) {
		case ACTION_TYPE.SET_CURRENT_PLAYER:
			return {
				...state,
				currentPlayer: payload,
			};
		case ACTION_TYPE.SET_FIELD:
			return {
				...state,
				field: payload,
			};
		case ACTION_TYPE.SET_STATUS:
			return {
				...state,
				status: payload,
			};
		case ACTION_TYPE.RESTART_GAME:
			return createInitialState();
		default:
			return state;
	}
};
