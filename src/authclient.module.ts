import {
  Global,
  Module,
} from '@nestjs/common';
import { AuthClientService } from './authclient.service.js';
import { ConfigurableModuleClass, MODULE_OPTIONS_TOKEN } from './authclient.module-definition.js';

@Global()
@Module({
  providers: [AuthClientService],
  exports: [AuthClientService, MODULE_OPTIONS_TOKEN],
})
export class AuthClientModule extends ConfigurableModuleClass {

}
