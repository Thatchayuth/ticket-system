"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateWorkflowTypeDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_workflow_type_dto_1 = require("./create-workflow-type.dto");
class UpdateWorkflowTypeDto extends (0, mapped_types_1.PartialType)(create_workflow_type_dto_1.CreateWorkflowTypeDto) {
}
exports.UpdateWorkflowTypeDto = UpdateWorkflowTypeDto;
//# sourceMappingURL=update-workflow-type.dto.js.map