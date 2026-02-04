import {Component, signal} from '@angular/core';
import {email, form, max, min, minLength, required, schema, FormField} from '@angular/forms/signals';

interface IForm {
  lastName: string;
  firstName: string;
  email: string;
  birthYear: number;
  phone: string;
  viaEmail: boolean;
  viaPhone: boolean;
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
  })

  #formSchema = schema<IForm>((root) => {
    required(root.email, { message: 'Email is required' });
    required(root.phone, { message: 'Phone number is required' });
    minLength(root.phone, 10, { message: 'Phone number must be at least 10 characters long' });
    email(root.email, { message: 'Email is not valid' });
    minLength(root.email, 6, { message: 'Email must be at least 6 characters long' });
    required(root.lastName, { message: 'Last name is required' });

    const date = new Date();
    min(root.birthYear, date.getFullYear() - 100, { message: 'Birth year is not valid' });
    max(root.birthYear, date.getFullYear(), { message: 'Birth year is not valid' });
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
