import { useId } from 'react';
import { Formik, Form, Field, type FormikHelpers, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import css from './NoteForm.module.css';
import { type NewNote, NoteTag } from '../../types/note';

interface NoteFormProps {
  onSubmit: (values: NewNote) => void;
  onCancel: () => void;
  isPending: boolean;
  isError: boolean;
}

const initialValues: NewNote = {
  title: '',
  content: '',
  tag: NoteTag.TODO,
};

const noteTagOptions = Object.values(NoteTag);

const Schema = Yup.object().shape({
  title: Yup.string()
    .min(3, 'Title must be at least 3 characters')
    .max(50, 'Title must be at most 50 characters')
    .required('Title is required'),
  content: Yup.string().max(500, 'Content must be at most 500 characters'),
  tag: Yup.mixed<NoteTag>().oneOf(noteTagOptions, 'Invalid tag').required('Tag is required'),
});

export default function NoteForm({ onCancel, onSubmit, isPending, isError }: NoteFormProps) {
  const baseId = useId();
  const fieldId = (name: string) => `${baseId}-${name}`;

  const handleSubmit = (values: NewNote, actions: FormikHelpers<NewNote>) => {
    onSubmit(values);
    actions.resetForm();
  };

  return (
    <Formik initialValues={initialValues} onSubmit={handleSubmit} validationSchema={Schema}>
      <Form className={css.form}>
        <div className={css.formGroup}>
          <label htmlFor={fieldId('title')}>Title</label>
          <Field id={fieldId('title')} type="text" name="title" className={css.input} />
          <ErrorMessage name="title" className={css.error} component="span" />
        </div>

        <div className={css.formGroup}>
          <label htmlFor={fieldId('content')}>Content</label>
          <Field
            as="textarea"
            id={fieldId('content')}
            name="content"
            rows={8}
            className={css.textarea}
          />
          <ErrorMessage name="content" className={css.error} component="span" />
        </div>

        <div className={css.formGroup}>
          <label htmlFor={fieldId('tag')}>Tag</label>
          <Field as="select" id={fieldId('tag')} name="tag" className={css.select}>
            {noteTagOptions.map(tag => (
              <option key={tag} value={tag}>
                {tag}
              </option>
            ))}
          </Field>
          <ErrorMessage name="tag" className={css.error} component="span" />
        </div>

        <div className={css.actions}>
          <button type="button" className={css.cancelButton} onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" className={css.submitButton} disabled={isPending}>
            {isPending ? 'Creating note...' : 'Create note'}
          </button>
        </div>
        {isError && <span className={css.error}>There was an error, please try again...</span>}
      </Form>
    </Formik>
  );
}
