package utez.edu.mx.server.modules.operations;

import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import utez.edu.mx.server.modules.operations.dto.NumsDTO;
import utez.edu.mx.server.utils.ApiResponse;

@RestController
@RequestMapping("/api-calc")
@CrossOrigin(origins = "*")
@AllArgsConstructor
public class OperationsController {
    private final OperationsService service;

    @PostMapping("/suma")
    public ResponseEntity<ApiResponse> doSuma(@RequestBody NumsDTO dto){
        return service.doSuma(dto);
    }
}
