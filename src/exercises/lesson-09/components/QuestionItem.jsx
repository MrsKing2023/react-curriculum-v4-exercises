import { useContext, useState } from 'react';
import { SurveyContext } from '../SurveyContext';
import { QUESTION_TYPES } from '../surveyReducer';
import styles from '../StudentWork.module.css';

// Question Item Component
export function QuestionItem({ question }) {
  const [workingText, setWorkingText] = useState(question.question);
  const [editingOptionIndex, setEditingOptionIndex] = useState(null);
  const [workingOptionText, setWorkingOptionText] = useState('');
  const { state, dispatch } = useContext(SurveyContext);

  const isEditing = state.ui.editingQuestionId === question.id;

  // Helper function to convert type to title case
  const formatQuestionType = (type) => {
    return type
      .split('-')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join('-');
  };

  const handleEdit = () => {
    setWorkingText(question.question);
    dispatch({
      type: 'SET_EDITING_QUESTION',
      payload: { questionId: question.id },
    });
  };

  const handleCancelEdit = () => {
    dispatch({
      type: 'SET_EDITING_QUESTION',
      payload: { questionId: null },
    });
  };

  const handleSave = () => {
    dispatch({
      type: 'UPDATE_QUESTION_TEXT',
      payload: { id: question.id, newText: workingText },
    });
    dispatch({
      type: 'SET_EDITING_QUESTION',
      payload: { questionId: null },
    });
  };

  const handleDelete = () => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this question?'
    );
    if (confirmed) {
      dispatch({ type: 'DELETE_QUESTION', payload: { id: question.id } });
    }
  };

  const handleEditOption = (index) => {
    setWorkingOptionText(question.options[index]);
    setEditingOptionIndex(index);
  };

  const handleCancelOptionEdit = () => {
    setEditingOptionIndex(null);
    setWorkingOptionText('');
  };

  const handleSaveOption = (index) => {
    dispatch({
      type: 'UPDATE_OPTION_TEXT',
      payload: {
        questionId: question.id,
        optionIndex: index,
        newText: workingOptionText,
      },
    });
    setEditingOptionIndex(null);
    setWorkingOptionText('');
  };

  const handleDeleteOption = (index) => {
    dispatch({
      type: 'DELETE_OPTION_FROM_QUESTION',
      payload: { questionId: question.id, optionIndex: index },
    });
  };

  const handleAddOption = () => {
    const optionText = prompt('Enter new option text:');
    if (optionText && optionText.trim()) {
      dispatch({
        type: 'ADD_OPTION_TO_QUESTION',
        payload: { questionId: question.id, optionText: optionText.trim() },
      });
    }
  };

  return (
    <div className={styles['question-item']}>
      <div className={styles['question-header']}>
        <span className={styles['question-type']}>
          Question Type: {formatQuestionType(question.type)}
        </span>
        <div className={styles['question-actions']}>
          <button
            className={styles['edit-btn']}
            onClick={isEditing ? handleCancelEdit : handleEdit}
          >
            {isEditing ? 'Cancel' : 'Edit'}
          </button>
          <button className={styles['delete-btn']} onClick={handleDelete}>
            Delete
          </button>
        </div>
      </div>

      <div className={styles['question-content']}>
        {isEditing ? (
          <div className={styles['edit-form']}>
            <input
              type="text"
              value={workingText}
              onChange={(e) => setWorkingText(e.target.value)}
              className={styles['question-input']}
            />
            <button className={styles['save-btn']} onClick={handleSave}>
              Save
            </button>
            <button className={styles['cancel-btn']} onClick={handleCancelEdit}>
              Cancel
            </button>
          </div>
        ) : (
          <h3>{question.question}</h3>
        )}
      </div>

      {question.type === QUESTION_TYPES.MULTIPLE_CHOICE && (
        <div className={styles['options-section']}>
          <h4>Answer Options:</h4>
          <ul>
            {question.options.map((option, index) => (
              <li key={index} className={styles['option-item']}>
                {editingOptionIndex === index ? (
                  <div className={styles['option-input-row']}>
                    <input
                      type="text"
                      value={workingOptionText}
                      onChange={(e) => setWorkingOptionText(e.target.value)}
                      className={styles['option-input']}
                    />
                    <button
                      className={styles['save-btn']}
                      onClick={() => handleSaveOption(index)}
                    >
                      Save
                    </button>
                    <button
                      className={styles['cancel-btn']}
                      onClick={handleCancelOptionEdit}
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <>
                    <span className={styles['option-text']}>{option}</span>
                    <button
                      className={styles['edit-btn']}
                      onClick={() => handleEditOption(index)}
                    >
                      Edit
                    </button>
                    <button
                      className={styles['delete-btn']}
                      onClick={() => handleDeleteOption(index)}
                      disabled={question.options.length <= 2}
                    >
                      Delete
                    </button>
                  </>
                )}
              </li>
            ))}
          </ul>
          <button
            className={styles['add-option-btn']}
            onClick={handleAddOption}
          >
            + Add Option
          </button>
        </div>
      )}
    </div>
  );
}
