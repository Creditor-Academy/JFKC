export function createDemoMachine({ steps, itemCount, tabIds }) {
  const ids = new Set(steps.map((step) => step.id));
  const first = steps[0].id;
  const work = steps.filter((step) => step.id !== 'upload' && step.id !== 'reports' && step.id !== 'review').map((step) => step.id);
  const revealStep = work[0];
  const detailStep = work[1] || work[0];
  const reviewStep = steps[steps.length - 1].id;

  function initialState() {
    return {
      step: first,
      phase: 'idle',
      started: false,
      localFileName: '',
      revealed: 0,
      cursor: 0,
      exceptionShown: false,
      reportTab: tabIds[0],
      completed: false,
    };
  }

  function reducer(state, action) {
    switch (action.type) {
      case 'use-samples':
        return { ...initialState(), step: revealStep, phase: 'playing', started: true };
      case 'local-file': {
        const name = String(action.name || '').trim().slice(0, 180);
        if (!name) return state;
        return { ...initialState(), step: revealStep, phase: 'playing', started: true, localFileName: name };
      }
      case 'tick': {
        if (state.phase !== 'playing') return state;
        if (state.step === revealStep) {
          if (state.revealed < itemCount) return { ...state, revealed: state.revealed + 1 };
          return { ...state, step: detailStep === revealStep ? 'reports' : detailStep, cursor: 0 };
        }
        if (state.step === detailStep) {
          if (state.cursor < itemCount) return { ...state, cursor: state.cursor + 1 };
          if (!state.exceptionShown) return { ...state, exceptionShown: true };
          return { ...state, step: 'reports', phase: 'settled' };
        }
        return state;
      }
      case 'settle':
        if (!state.started) return state;
        return {
          ...state,
          step: 'reports',
          phase: 'settled',
          revealed: itemCount,
          cursor: itemCount,
          exceptionShown: true,
        };
      case 'set-tab':
        if (!tabIds.includes(action.tab)) return state;
        return { ...state, reportTab: action.tab };
      case 'goto': {
        if (!ids.has(action.step)) return state;
        if (!state.started && action.step !== first) return state;
        if (action.step === first) return { ...state, step: first };
        return {
          ...state,
          step: action.step,
          phase: action.step === revealStep || action.step === detailStep ? state.phase : 'settled',
          revealed: itemCount,
          cursor: itemCount,
          exceptionShown: true,
          completed: action.step === reviewStep ? true : state.completed,
        };
      }
      case 'replay':
        return initialState();
      default:
        return state;
    }
  }

  return { initialState, reducer, steps, itemCount, tabIds };
}
