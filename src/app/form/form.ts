import {Component, signal} from '@angular/core';
import {
  email,
  form,
  max,
  min,
  minLength,
  required,
  schema,
  FormField,
  applyWhen,
  pattern, validate
} from '@angular/forms/signals';

interface IForm {
  lastName: string;
  firstName: string;
  email: string;
  birthYear: number;
  phone: string;
  viaEmail: boolean;
  viaPhone: boolean;
  password: string;
  confirmPassword: string;
}

@Component({
  selector: 'app-form',
  imports: [FormField],
  templateUrl: './form.html',
  styleUrl: './form.css',
})
export class Form {

  #formModel = signal<IForm>({
    lastName: '',
    firstName: '',
    email: '',
    phone: '',
    birthYear: NaN,
    viaEmail: false,
    viaPhone: false,
    password: '',
    confirmPassword: ''
  })

  #formSchema = schema<IForm>((root) => {
    required(root.email, { message: 'Email is required', when: ({valueOf}) => valueOf(root.viaEmail) });
    applyWhen(
      root.phone,
      ({valueOf}) => valueOf(root.viaPhone),
      (phonePath) => {
        required(phonePath, { message: 'Phone number is required' });
        pattern(phonePath, /^(?:0[1-9]\d{8}|(?:\+33|0)[6-7]\d{8})$/, {
          message: 'The phone number must be a valid French phone number (ex: 0612345678 or +33612345678).'
        });
      }
    );
    email(root.email, { message: 'Email is not valid' });
    minLength(root.email, 6, { message: 'Email must be at least 6 characters long' });
    required(root.lastName, { message: 'Last name is required' });

    const date = new Date();
    min(root.birthYear, date.getFullYear() - 100, { message: 'Birth year is not valid' });
    max(root.birthYear, date.getFullYear(), { message: 'Birth year is not valid' });


    validate(root.password, (ctx) => {
      const password = ctx.value();
      const confirmPassword = ctx.valueOf(root.confirmPassword);
      if(confirmPassword === password) return null;
      return {
        message: 'Password and confirmation do not match',
        kind: 'password-match'
      }
      // RQ SUR validateTree(rootPath, ctx =>)
    })

  })

  protected form = form(this.#formModel, this.#formSchema);

  constructor() {
    /*effect(() => {
      console.log('Form value changed:', this.form().valid());
    });*/

  }


  protected send(event:Event) {
    event.preventDefault();
    console.log('Form value changed:', this.form().value());
  }
}
