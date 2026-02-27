import { createContext, useContext, useReducer, useCallback } from 'react';

const AppContext = createContext(null);

const initialState = {
  // Symptom checker flow
  currentStep: 0,
  symptoms: [],
  age: '',
  ageGroup: '',
  medicalHistory: [],
  // Results
  result: null,
  // UI state
  isLoading: false,
  calmMode: false,
  // History
  history: [],
};

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_STEP':
      return { ...state, currentStep: action.payload };
    case 'ADD_SYMPTOM':
      if (state.symptoms.find((s) => s.id === action.payload.id)) return state;
      return { ...state, symptoms: [...state.symptoms, action.payload] };
    case 'REMOVE_SYMPTOM':
      return { ...state, symptoms: state.symptoms.filter((s) => s.id !== action.payload) };
    case 'SET_AGE':
      return { ...state, age: action.payload };
    case 'SET_AGE_GROUP':
      return { ...state, ageGroup: action.payload };
    case 'SET_MEDICAL_HISTORY':
      return { ...state, medicalHistory: action.payload };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_RESULT':
      return { ...state, result: action.payload, isLoading: false };
    case 'TOGGLE_CALM_MODE':
      return { ...state, calmMode: !state.calmMode };
    case 'SAVE_TO_HISTORY':
      return { ...state, history: [action.payload, ...state.history].slice(0, 10) };
    case 'RESET_CHECKER':
      return {
        ...state,
        currentStep: 0,
        symptoms: [],
        age: '',
        ageGroup: '',
        medicalHistory: [],
        result: null,
        isLoading: false,
      };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const addSymptom = useCallback((symptom) => {
    dispatch({ type: 'ADD_SYMPTOM', payload: symptom });
  }, []);

  const removeSymptom = useCallback((id) => {
    dispatch({ type: 'REMOVE_SYMPTOM', payload: id });
  }, []);

  const setStep = useCallback((step) => {
    dispatch({ type: 'SET_STEP', payload: step });
  }, []);

  const setAge = useCallback((age) => {
    dispatch({ type: 'SET_AGE', payload: age });
  }, []);

  const setAgeGroup = useCallback((group) => {
    dispatch({ type: 'SET_AGE_GROUP', payload: group });
  }, []);

  const setMedicalHistory = useCallback((history) => {
    dispatch({ type: 'SET_MEDICAL_HISTORY', payload: history });
  }, []);

  const setResult = useCallback((result) => {
    dispatch({ type: 'SET_RESULT', payload: result });
  }, []);

  const setLoading = useCallback((loading) => {
    dispatch({ type: 'SET_LOADING', payload: loading });
  }, []);

  const toggleCalmMode = useCallback(() => {
    dispatch({ type: 'TOGGLE_CALM_MODE' });
  }, []);

  const resetChecker = useCallback(() => {
    dispatch({ type: 'RESET_CHECKER' });
  }, []);

  const value = {
    ...state,
    addSymptom,
    removeSymptom,
    setStep,
    setAge,
    setAgeGroup,
    setMedicalHistory,
    setResult,
    setLoading,
    toggleCalmMode,
    resetChecker,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}
