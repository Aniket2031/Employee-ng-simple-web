import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators,AbstractControl,ValidationErrors} from '@angular/forms';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {

  user = new FormGroup({
    fullName: new FormControl('', [Validators.required, Validators.minLength(5)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(4)]),
    confirmpassword: new FormControl('', [Validators.required])
  }, { validators: RegisterComponent.passwordMatchValidator }); 

    static passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
    const password = control.get('password')?.value;
    const confirmpassword = control.get('confirmpassword')?.value;

    if (password !== confirmpassword) {
       return { passwordMismatch: true };
     }

      return null;
  }


 register() {
    if (this.user.valid) {
      alert("Registration successful!");
      console.log(this.user.value);
    } else {
      this.user.markAllAsTouched(); // 👈 हे user ला validate करायला भाग पाडतो
    }
  }
}
   

    
  




